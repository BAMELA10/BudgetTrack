import { Component } from '@angular/core';

@Component({
  selector: 'app-styleguide',
  standalone: true,
  template: `
    <div style="padding: 40px; max-width: 1200px; margin: 0 auto;">
      <h1 style="margin-bottom: 24px;">Design System - BudgetTrack</h1>

      <div
        style="display: grid; gap: 24px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));"
      >
        <!-- Carte Glass -->
        <div class="glass" style="padding: 24px;">
          <h3 style="margin-bottom: 12px;">Carte Glassmorphism</h3>
          <p>Ceci est une carte utilisant la classe <code>.glass</code>.</p>
          <p style="margin-top: 16px;">
            <span style="color: var(--color-income); font-weight: bold;">+ 1 200 000 XAF</span>
            (Revenu) <br />
            <span style="color: var(--color-expense); font-weight: bold;">- 45 000 XAF</span>
            (Dépense)
          </p>
        </div>

        <!-- Carte avec ombre glow -->
        <div class="glass" style="padding: 24px; box-shadow: var(--shadow-glow);">
          <h3 style="margin-bottom: 12px;">Ombre Glow</h3>
          <p>Cette carte utilise <code>--shadow-glow</code>.</p>
        </div>

        <!-- Couleurs primaires -->
        <div class="glass" style="padding: 24px;">
          <h3 style="margin-bottom: 12px;">Couleurs</h3>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <div
              style="width: 40px; height: 40px; border-radius: 50%; background: var(--color-primary);"
            ></div>
            <div
              style="width: 40px; height: 40px; border-radius: 50%; background: var(--color-income);"
            ></div>
            <div
              style="width: 40px; height: 40px; border-radius: 50%; background: var(--color-expense);"
            ></div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class Styleguide {}
