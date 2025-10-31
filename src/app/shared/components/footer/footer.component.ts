import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'kata-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {}
