import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { ContractSection } from '../../interfaces/contract-section';
import { ContractService } from '../../services/contract/contract.service';

@Component({
  selector: 'kata-recapitulatif-contrat',
  templateUrl: './recapitulatif-contrat.component.html',
  styleUrls: ['./recapitulatif-contrat.component.scss'],
})
export class RecapitulatifContratComponent {
  public allSectionTitle$ = this.contractService.allSectionTitle$;
  public contractSection$: Observable<ContractSection[]> =
    this.contractService.getSectionByName();

  public selectedSection = '';
  constructor(private contractService: ContractService) {}

  public onChange(event: any) {
    const name = event.target.value;

    this.contractSection$ = this.contractService.getSectionByName(name);
  }

  public updateSection(sectionTitle: string) {
    this.selectedSection = sectionTitle;
  }
}
