import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateOperatorReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    periodEnd: {
      displayName: 'PeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    periodStart: {
      displayName: 'PeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    permitId: {
      displayName: 'PermitId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCollections: {
      displayName: 'TotalCollections';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalVolumeCubicMeters: {
      displayName: 'TotalVolumeCubicMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Compiles operational metrics and compliance scores into a period report for a facility or fleet.
   */
  export interface Params {
    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly periodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly periodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly permitId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly totalCollections?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalVolumeCubicMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compiles operational metrics and compliance scores into a period report for a facility or fleet.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateOperatorReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateOperatorReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compiles operational metrics and compliance scores into a period report for a facility or fleet.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} periodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} periodStart
 * @param {ActionParam.PrimitiveType<"string">} [permitId]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"integer">} [totalCollections]
 * @param {ActionParam.PrimitiveType<"double">} [totalVolumeCubicMeters]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateOperatorReport extends ActionDefinition<generateOperatorReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateOperatorReport';
    description: 'Compiles operational metrics and compliance scores into a period report for a facility or fleet.';
    displayName: 'Generate Operator Report';
    modifiedEntities: {
      OperatorReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateOperatorReport.ParamsDefinition;
    rid: 'ri.action.generate-operator-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-operator-report';

    signatures: generateOperatorReport.Signatures;
  };
  apiName: 'generateOperatorReport';
  type: 'action';
  unsanitizedApiName: 'generate-operator-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateOperatorReport: generateOperatorReport = {
  apiName: 'generateOperatorReport',
  type: 'action',
  unsanitizedApiName: 'generate-operator-report',
  osdkMetadata: $osdkMetadata,
};
