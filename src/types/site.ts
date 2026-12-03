export interface SiteIdentity {
  readonly name: string;
  readonly roleLine: string;
  readonly philosophy: string;
  readonly statusLabel: string;
  readonly description: string;
  readonly locale: string;
}

export interface PlannedAsset {
  readonly id: string;
  readonly label: string;
  readonly expectedPath: string;
  readonly purpose: string;
}
