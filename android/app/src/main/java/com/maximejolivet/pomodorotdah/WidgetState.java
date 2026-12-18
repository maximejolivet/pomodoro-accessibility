package com.maximejolivet.pomodorotdah;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Color;
import org.json.JSONObject;

/**
 * État écrit par l'app (WidgetBridgePlugin), en JSON. Le widget ne lit que le minuteur et le
 * thème : les autres champs du contrat TypeScript (focus, objectif, libellés) sont ignorés.
 */
final class WidgetState {

    static final String PREFS = "pomodoro_widget";
    static final String KEY = "widgetState";

    /** running | paused | idle */
    final String state;
    final int color;
    /** Heure de fin (ms depuis 1970) quand le décompte tourne, 0 sinon. */
    final long endAt;
    /** Ce que le cadran montre à l'écriture : durée réglée au repos, temps restant en pause. */
    final double dialSeconds;
    /** Vrai quand la graduation vaut des secondes : une étape qui dure moins d'une minute. */
    final boolean inSeconds;
    final String labelSecShort;
    final boolean dark;

    private WidgetState(JSONObject json) {
        JSONObject timer = json.optJSONObject("timer");
        if (timer == null) timer = new JSONObject();
        JSONObject labels = json.optJSONObject("labels");
        if (labels == null) labels = new JSONObject();

        state = timer.optString("state", "idle");
        color = parseColor(timer.optString("color", "#8b6fd6"));
        endAt = (long) timer.optDouble("endAt", 0);
        inSeconds = "seconds".equals(timer.optString("dialUnit", "minutes"));
        double paused = timer.optDouble("remainingSeconds", Double.NaN);
        double dial = timer.optDouble("dialSeconds", Double.NaN);
        dialSeconds = !Double.isNaN(paused)
            ? paused
            : Double.isNaN(dial)
              ? 0
              : dial;
        labelSecShort = labels.optString("secShort", "s");
        dark = json.optBoolean("dark", false);
    }

    /** L'état enregistré, ou un aperçu quand l'app n'a encore rien écrit (galerie de widgets). */
    static WidgetState load(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(
            PREFS,
            Context.MODE_PRIVATE
        );
        String json = prefs.getString(KEY, null);
        if (json != null) {
            try {
                return new WidgetState(new JSONObject(json));
            } catch (Exception ignored) {
                // JSON illisible : mieux vaut l'aperçu qu'un widget vide
            }
        }
        try {
            return new WidgetState(
                new JSONObject(
                    "{\"timer\":{\"state\":\"idle\",\"color\":\"#8b6fd6\"," +
                        "\"dialUnit\":\"minutes\",\"dialSeconds\":1500}," +
                        "\"labels\":{\"secShort\":\"s\"},\"dark\":false}"
                )
            );
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    boolean isRunning() {
        return "running".equals(state) && endAt > System.currentTimeMillis();
    }

    boolean isPaused() {
        return "paused".equals(state);
    }

    /** Secondes restantes maintenant : déduites de l'heure de fin, sinon telles qu'écrites. */
    double secondsLeft() {
        if ("running".equals(state) && endAt > 0) {
            return Math.max(0, (endAt - System.currentTimeMillis()) / 1000.0);
        }
        return dialSeconds;
    }

    /** Ce que le cadran gradue, toujours de 0 à 60 : des secondes ou des minutes. */
    double dialUnits() {
        double left = secondsLeft();
        return Math.min(60, inSeconds ? left : left / 60);
    }

    private static int parseColor(String hex) {
        try {
            return Color.parseColor(hex.startsWith("#") ? hex : "#" + hex);
        } catch (Exception e) {
            return Color.parseColor("#8b6fd6");
        }
    }
}
