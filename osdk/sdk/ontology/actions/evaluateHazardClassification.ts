import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateHazardClassification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    classificationId: {
      displayName: 'ClassificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classificationResult: {
      displayName: 'ClassificationResult';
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    evaluatorId: {
      displayName: 'EvaluatorId';
      multiplicity: false;
      nullable: true;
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
    governorCheckPassed: {
      displayName: 'GovernorCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    inputCategoryCode: {
      displayName: 'InputCategoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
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
  };

  /**
   * Runs the hazard-misclassification-gate governor check against a collection request's waste category.
   */
  export interface Params {
    readonly classificationId: ActionParam.PrimitiveType<'string'>;

    readonly classificationResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly evaluatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly inputCategoryCode: ActionParam.PrimitiveType<'string'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the hazard-misclassification-gate governor check against a collection request's waste category.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateHazardClassification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateHazardClassification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the hazard-misclassification-gate governor check against a collection request's waste category.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} classificationId
 * @param {ActionParam.PrimitiveType<"string">} classificationResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} evaluatedAt
 * @param {ActionParam.PrimitiveType<"string">} [evaluatorId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorCheckPassed]
 * @param {ActionParam.PrimitiveType<"string">} inputCategoryCode
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateHazardClassification extends ActionDefinition<evaluateHazardClassification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateHazardClassification';
    description: "Runs the hazard-misclassification-gate governor check against a collection request's waste category.";
    displayName: 'Evaluate Hazard Classification';
    modifiedEntities: {
      HazardClassificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateHazardClassification.ParamsDefinition;
    rid: 'ri.action.evaluate-hazard-classification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-hazard-classification';

    signatures: evaluateHazardClassification.Signatures;
  };
  apiName: 'evaluateHazardClassification';
  type: 'action';
  unsanitizedApiName: 'evaluate-hazard-classification';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateHazardClassification: evaluateHazardClassification = {
  apiName: 'evaluateHazardClassification',
  type: 'action',
  unsanitizedApiName: 'evaluate-hazard-classification',
  osdkMetadata: $osdkMetadata,
};
