import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateMarketEntryPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activatedAt: {
      displayName: 'ActivatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorPolicyRef: {
      displayName: 'GovernorPolicyRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseCode: {
      displayName: 'PhaseCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseLabel: {
      displayName: 'PhaseLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates a phase in the market-entry pipeline and records the activation timestamp.
   */
  export interface Params {
    readonly activatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorPolicyRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseCode: ActionParam.PrimitiveType<'string'>;

    readonly phaseLabel: ActionParam.PrimitiveType<'string'>;

    readonly sequenceOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a phase in the market-entry pipeline and records the activation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateMarketEntryPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateMarketEntryPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a phase in the market-entry pipeline and records the activation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorPolicyRef]
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} phaseCode
 * @param {ActionParam.PrimitiveType<"string">} phaseLabel
 * @param {ActionParam.PrimitiveType<"integer">} sequenceOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateMarketEntryPhase extends ActionDefinition<activateMarketEntryPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateMarketEntryPhase';
    description: 'Activates a phase in the market-entry pipeline and records the activation timestamp.';
    displayName: 'Activate Market-Entry Phase';
    modifiedEntities: {
      MarketEntryPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: activateMarketEntryPhase.ParamsDefinition;
    rid: 'ri.action.activate-market-entry-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-market-entry-phase';

    signatures: activateMarketEntryPhase.Signatures;
  };
  apiName: 'activateMarketEntryPhase';
  type: 'action';
  unsanitizedApiName: 'activate-market-entry-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateMarketEntryPhase: activateMarketEntryPhase = {
  apiName: 'activateMarketEntryPhase',
  type: 'action',
  unsanitizedApiName: 'activate-market-entry-phase',
  osdkMetadata: $osdkMetadata,
};
