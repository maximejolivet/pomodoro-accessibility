package com.maximejolivet.pomodorotdah;

import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import androidx.activity.EdgeToEdge;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Plugin local à l'app : il s'enregistre avant que le bridge ne démarre.
        registerPlugin(WidgetBridgePlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // targetSdk 36 impose le bord-à-bord : setStatusBarColor est ignoré. On retire le contenu
        // sous la barre d'état et on laisse le fond noir de la fenêtre la peindre.
        View content = findViewById(android.R.id.content);
        content.setBackgroundColor(Color.BLACK);
        ViewCompat.setOnApplyWindowInsetsListener(content, (v, insets) -> {
            v.setPadding(
                0,
                insets.getInsets(WindowInsetsCompat.Type.statusBars()).top,
                0,
                0
            );
            return insets;
        });
        // Icônes claires sur fond noir ; réappliqué après le premier layout, sinon le système le réinitialise.
        content.post(() ->
            new WindowInsetsControllerCompat(
                getWindow(),
                content
            ).setAppearanceLightStatusBars(false)
        );
    }
}
