import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleCollectionRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedVehicleId: {
      displayName: 'AssignedVehicleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plannedAt: {
      displayName: 'PlannedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stopCount: {
      displayName: 'StopCount';
      multiplicity: false;
      nullable: true;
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
   * Plans a collection route by assigning vehicles and stops based on pending collection requests.
   */
  export interface Params {
    readonly assignedVehicleId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly plannedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly stopCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Plans a collection route by assigning vehicles and stops based on pending collection requests.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleCollectionRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleCollectionRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Plans a collection route by assigning vehicles and stops based on pending collection requests.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedVehicleId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedAt
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"integer">} [stopCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleCollectionRoute extends ActionDefinition<scheduleCollectionRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleCollectionRoute';
    description: 'Plans a collection route by assigning vehicles and stops based on pending collection requests.';
    displayName: 'Schedule Collection Route';
    modifiedEntities: {
      CollectionRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleCollectionRoute.ParamsDefinition;
    rid: 'ri.action.schedule-collection-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-collection-route';

    signatures: scheduleCollectionRoute.Signatures;
  };
  apiName: 'scheduleCollectionRoute';
  type: 'action';
  unsanitizedApiName: 'schedule-collection-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleCollectionRoute: scheduleCollectionRoute = {
  apiName: 'scheduleCollectionRoute',
  type: 'action',
  unsanitizedApiName: 'schedule-collection-route',
  osdkMetadata: $osdkMetadata,
};
