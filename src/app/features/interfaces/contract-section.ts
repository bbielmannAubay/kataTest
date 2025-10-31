import { ContractSectionItem } from './contract-section-item';

export interface ContractSection {
  title: string;
  icon: string;
  items: ContractSectionItem[];
}
