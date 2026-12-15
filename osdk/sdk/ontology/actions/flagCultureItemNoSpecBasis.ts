import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagCultureItemNoSpecBasis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hasSpecBasis: {
      displayName: 'HasSpecBasis';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCategory: {
      displayName: 'ItemCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemName: {
      displayName: 'ItemName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    swahiliName: {
      displayName: 'SwahiliName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a culture catalog item as lacking spec-basis, preventing it from being used in downstream compliance checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSpecBasis?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCategory: ActionParam.PrimitiveType<'string'>;

    readonly itemName: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly swahiliName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a culture catalog item as lacking spec-basis, preventing it from being used in downstream compliance checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagCultureItemNoSpecBasis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagCultureItemNoSpecBasis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a culture catalog item as lacking spec-basis, preventing it from being used in downstream compliance checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasSpecBasis]
 * @param {ActionParam.PrimitiveType<"string">} itemCategory
 * @param {ActionParam.PrimitiveType<"string">} itemName
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"string">} swahiliName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagCultureItemNoSpecBasis extends ActionDefinition<flagCultureItemNoSpecBasis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagCultureItemNoSpecBasis';
    description: 'Marks a culture catalog item as lacking spec-basis, preventing it from being used in downstream compliance checks.';
    displayName: 'Flag Culture Item Without Spec-Basis';
    modifiedEntities: {
      NationalCultureItem: {
        created: true;
        modified: false;
      };
    };
    parameters: flagCultureItemNoSpecBasis.ParamsDefinition;
    rid: 'ri.action.flag-culture-item-no-spec-basis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-culture-item-no-spec-basis';

    signatures: flagCultureItemNoSpecBasis.Signatures;
  };
  apiName: 'flagCultureItemNoSpecBasis';
  type: 'action';
  unsanitizedApiName: 'flag-culture-item-no-spec-basis';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagCultureItemNoSpecBasis: flagCultureItemNoSpecBasis = {
  apiName: 'flagCultureItemNoSpecBasis',
  type: 'action',
  unsanitizedApiName: 'flag-culture-item-no-spec-basis',
  osdkMetadata: $osdkMetadata,
};
