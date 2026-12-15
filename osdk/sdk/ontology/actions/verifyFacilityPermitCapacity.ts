import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyFacilityPermitCapacity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dailyCapacityTons: {
      displayName: 'DailyCapacityTons';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityName: {
      displayName: 'FacilityName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    permitId: {
      displayName: 'PermitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    permittedCategories: {
      displayName: 'PermittedCategories';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: true;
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
    validFrom: {
      displayName: 'ValidFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validUntil: {
      displayName: 'ValidUntil';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Checks whether a facility's remaining daily intake capacity can accept a proposed collection volume.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dailyCapacityTons: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly permitId: ActionParam.PrimitiveType<'string'>;

    readonly permittedCategories: ActionParam.PrimitiveType<'string'>;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validUntil?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks whether a facility's remaining daily intake capacity can accept a proposed collection volume.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyFacilityPermitCapacity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyFacilityPermitCapacity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks whether a facility's remaining daily intake capacity can accept a proposed collection volume.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dailyCapacityTons
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} permitId
 * @param {ActionParam.PrimitiveType<"string">} permittedCategories
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [validFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validUntil]
 */
export interface verifyFacilityPermitCapacity extends ActionDefinition<verifyFacilityPermitCapacity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyFacilityPermitCapacity';
    description: "Checks whether a facility's remaining daily intake capacity can accept a proposed collection volume.";
    displayName: 'Verify Facility Permit Capacity';
    modifiedEntities: {
      FacilityPermit: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyFacilityPermitCapacity.ParamsDefinition;
    rid: 'ri.action.verify-facility-permit-capacity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-facility-permit-capacity';

    signatures: verifyFacilityPermitCapacity.Signatures;
  };
  apiName: 'verifyFacilityPermitCapacity';
  type: 'action';
  unsanitizedApiName: 'verify-facility-permit-capacity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyFacilityPermitCapacity: verifyFacilityPermitCapacity = {
  apiName: 'verifyFacilityPermitCapacity',
  type: 'action',
  unsanitizedApiName: 'verify-facility-permit-capacity',
  osdkMetadata: $osdkMetadata,
};
