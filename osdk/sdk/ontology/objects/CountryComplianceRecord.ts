import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryPhase } from './MarketEntryPhase.js';
import type { ProcurementStatuteEntry } from './ProcurementStatuteEntry.js';
import type { NationalCultureItem } from './NationalCultureItem.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CountryComplianceRecord {
  export type PropertyKeys =
    | 'complianceStatus'
    | 'countryName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFlagshipRepo'
    | 'iso3166Code'
    | 'lastAuditTimestamp'
    | 'swahiliName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cultureItems: NationalCultureItem.ObjectSet;
    readonly phases: MarketEntryPhase.ObjectSet;
    readonly statuteEntries: ProcurementStatuteEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceStatus'
     */
    readonly complianceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CountryName'
     */
    readonly countryName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFlagshipRepo'
     */
    readonly isFlagshipRepo: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Code'
     */
    readonly iso3166Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAuditTimestamp'
     */
    readonly lastAuditTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SwahiliName'
     */
    readonly swahiliName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CountryComplianceRecord, CountryComplianceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CountryComplianceRecord.Props = keyof CountryComplianceRecord.Props,
  > = $Osdk.Instance<CountryComplianceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CountryComplianceRecord.Props = keyof CountryComplianceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CountryComplianceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CountryComplianceRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CountryComplianceRecord.ObjectSet;
    props: CountryComplianceRecord.Props;
    linksType: CountryComplianceRecord.Links;
    strictProps: CountryComplianceRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CountryComplianceRecord';
    description: 'Top-level compliance record for Tanzania (TZA) as an ISO 3166 country entity, tracking market-entry eligibility and procurement statute adherence.';
    displayName: 'Country Compliance Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      cultureItems: $ObjectMetadata.Link<NationalCultureItem, true>;
      phases: $ObjectMetadata.Link<MarketEntryPhase, true>;
      statuteEntries: $ObjectMetadata.Link<ProcurementStatuteEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceStatus'
       */
      complianceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CountryName'
       */
      countryName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFlagshipRepo'
       */
      isFlagshipRepo: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Code'
       */
      iso3166Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAuditTimestamp'
       */
      lastAuditTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SwahiliName'
       */
      swahiliName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CountryComplianceRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CountryComplianceRecord = {
  type: 'object',
  apiName: 'CountryComplianceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CountryComplianceRecord',
  },
} satisfies CountryComplianceRecord & { internalDoNotUseMetadata: { rid: string } } as CountryComplianceRecord;
