import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { ContractSection } from '../../interfaces/contract-section';

@Component({
  selector: 'kata-section-contract',
  templateUrl: './section-contract.component.html',
  styleUrls: ['./section-contract.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionContractComponent {
  @Input() section!: ContractSection;
  @Output() updateSection = new EventEmitter<string>();
}
