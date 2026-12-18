package com.maximejolivet.pomodorotdah;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.os.Build;
import android.os.SystemClock;
import android.util.TypedValue;
import android.view.View;
import android.widget.RemoteViews;
import java.util.Locale;

/**
 * Widget d'écran d'accueil : seulement le cadran du minuteur et son temps. Pas de mode,
 * pas d'objectif de focus.
 *
 * Deux horloges cohabitent, et c'est ce qui le rend tenable pour la batterie : le
 * <b>chronomètre</b> égrène les secondes tout seul, et une <b>alarme</b> ne redessine le
 * cadran qu'au changement de graduation. Le décompte arrêté, l'alarme l'est aussi.
 */
public class PomodoroWidgetProvider extends AppWidgetProvider {

    static final String ACTION_TICK =
        "com.maximejolivet.pomodorotdah.WIDGET_TICK";

    /** Le bitmap voyage par IPC : au-delà, la transaction casse. 320 px suffisent largement. */
    private static final int MAX_DIAL_PX = 320;

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        for (int id : ids) render(context, manager, id);
        scheduleTick(context);
    }

    @Override
    public void onAppWidgetOptionsChanged(
        Context context,
        AppWidgetManager manager,
        int id,
        android.os.Bundle options
    ) {
        render(context, manager, id);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (ACTION_TICK.equals(intent.getAction())) updateAll(context);
    }

    @Override
    public void onDisabled(Context context) {
        cancelTick(context);
    }

    /** Appelé par le pont quand l'app écrit un nouvel état, et à chaque battement. */
    static void updateAll(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(
            new ComponentName(context, PomodoroWidgetProvider.class)
        );
        for (int id : ids) render(context, manager, id);
        scheduleTick(context);
    }

    private static void render(
        Context context,
        AppWidgetManager manager,
        int id
    ) {
        WidgetState state = WidgetState.load(context);
        android.os.Bundle options = manager.getAppWidgetOptions(id);
        int widthDp = options.getInt(
            AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH,
            110
        );
        int heightDp = options.getInt(
            AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT,
            110
        );

        RemoteViews views = new RemoteViews(
            context.getPackageName(),
            R.layout.widget_pomodoro
        );

        views.setInt(
            R.id.widget_root,
            "setBackgroundResource",
            state.dark ? R.drawable.widget_bg_dark : R.drawable.widget_bg_light
        );

        // Le cadran prend le plus petit côté disponible, le temps se pose dessous.
        int sideDp = Math.min(widthDp, heightDp);
        int px = Math.min(
            MAX_DIAL_PX,
            Math.max(96, dpToPx(context, sideDp - 40))
        );
        Bitmap dial = DialBitmap.render(
            state.dialUnits(),
            state.color,
            state.dark,
            state.inSeconds ? state.labelSecShort : null,
            px
        );
        views.setImageViewBitmap(R.id.widget_dial, dial);

        int ink = state.dark ? 0xFFE8ECEE : 0xFF2F3336;
        int muted = state.dark ? 0xFFA0ABB1 : 0xFF5F6A6F;

        // Le chronomètre ne sert qu'au décompte en cours : lui seul avance tout seul.
        if (state.isRunning()) {
            long base =
                SystemClock.elapsedRealtime() +
                (state.endAt - System.currentTimeMillis());
            views.setChronometer(R.id.widget_time, base, null, true);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                views.setChronometerCountDown(R.id.widget_time, true);
            }
            views.setViewVisibility(R.id.widget_time, View.VISIBLE);
            views.setViewVisibility(R.id.widget_time_static, View.GONE);
            views.setTextColor(R.id.widget_time, ink);
        } else {
            views.setChronometer(
                R.id.widget_time,
                SystemClock.elapsedRealtime(),
                null,
                false
            );
            views.setViewVisibility(R.id.widget_time, View.GONE);
            views.setViewVisibility(R.id.widget_time_static, View.VISIBLE);
            views.setTextViewText(
                R.id.widget_time_static,
                formatSeconds(state.secondsLeft())
            );
            views.setTextColor(
                R.id.widget_time_static,
                state.isPaused() ? muted : ink
            );
        }

        // Toucher le widget ouvre l'app, et rien d'autre : il montre, il ne commande pas.
        Intent open = context
            .getPackageManager()
            .getLaunchIntentForPackage(context.getPackageName());
        if (open != null) {
            int flags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) flags |=
                PendingIntent.FLAG_IMMUTABLE;
            views.setOnClickPendingIntent(
                R.id.widget_root,
                PendingIntent.getActivity(context, 0, open, flags)
            );
        }

        manager.updateAppWidget(id, views);
    }

    /**
     * Pose l'alarme du prochain changement de graduation, et seulement si le décompte tourne.
     * Une minute sur un cadran gradué en minutes ; cinq secondes quand il compte des secondes.
     */
    private static void scheduleTick(Context context) {
        WidgetState state = WidgetState.load(context);
        AlarmManager alarms = (AlarmManager) context.getSystemService(
            Context.ALARM_SERVICE
        );
        if (alarms == null) return;
        PendingIntent pending = tickIntent(context);

        if (!state.isRunning()) {
            alarms.cancel(pending);
            return;
        }

        long step = state.inSeconds ? 5000 : 60_000;
        long remaining = Math.max(0, state.endAt - System.currentTimeMillis());
        long untilNext = remaining % step;
        if (untilNext < 1000) untilNext += step;
        long at = System.currentTimeMillis() + untilNext;

        // Alarme exacte quand le système l'accorde, sinon une alarme ordinaire : le cadran
        // retardera un peu, il ne s'arrêtera pas.
        if (
            Build.VERSION.SDK_INT < Build.VERSION_CODES.S ||
            alarms.canScheduleExactAlarms()
        ) {
            alarms.setExact(AlarmManager.RTC, at, pending);
        } else {
            alarms.set(AlarmManager.RTC, at, pending);
        }
    }

    private static void cancelTick(Context context) {
        AlarmManager alarms = (AlarmManager) context.getSystemService(
            Context.ALARM_SERVICE
        );
        if (alarms != null) alarms.cancel(tickIntent(context));
    }

    private static PendingIntent tickIntent(Context context) {
        Intent intent = new Intent(
            context,
            PomodoroWidgetProvider.class
        ).setAction(ACTION_TICK);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) flags |=
            PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getBroadcast(context, 0, intent, flags);
    }

    private static String formatSeconds(double seconds) {
        int total = (int) Math.ceil(seconds);
        return String.format(Locale.US, "%02d:%02d", total / 60, total % 60);
    }

    private static int dpToPx(Context context, int dp) {
        return (int) TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP,
            dp,
            context.getResources().getDisplayMetrics()
        );
    }
}
