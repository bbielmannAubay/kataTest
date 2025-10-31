import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, iif, Observable, ReplaySubject } from 'rxjs';
import { first, map, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ContractSection } from '../../interfaces/contract-section';

const ALL_SECTION_LABEL = 'Toutes les sections';

@Injectable({
  providedIn: 'root',
})
export class ContractService {
  private contractSubject: BehaviorSubject<ContractSection[]> =
    new BehaviorSubject<ContractSection[]>([]);

  public contract$ = this.contractSubject.asObservable();

  constructor(private http: HttpClient) {
    this.getContract().pipe(first()).subscribe();
  }

  private getContract(): Observable<ContractSection[]> {
    return this.http
      .get<ContractSection[]>(environment.contract)
      .pipe(tap((contracts) => this.contractSubject.next(contracts)));
  }

  //#region selectors
  public allSectionTitle$ = this.contract$.pipe(
    map((contractSection) => contractSection.map((item) => item.title)),
    map((contractSection) => [ALL_SECTION_LABEL, ...contractSection])
  );

  public getSectionByName(
    name: string = ALL_SECTION_LABEL
  ): Observable<ContractSection[]> {
    return iif(
      () => name === ALL_SECTION_LABEL,
      this.contract$,
      this.contract$.pipe(
        map((contractSection) =>
          contractSection.filter((item) => item.title === name)
        )
      )
    );
  }

  //#endregion
}
