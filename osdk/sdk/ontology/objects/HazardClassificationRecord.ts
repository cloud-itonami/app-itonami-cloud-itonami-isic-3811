import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CollectionRequest } from './CollectionRequest.js';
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

export namespace HazardClassificationRecord {
  export type PropertyKeys =
    | 'classificationId'
    | 'classificationResult'
    | 'createdAt'
    | 'egressPermitted'
    | 'evaluatedAt'
    | 'evaluatorId'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorCheckPassed'
    | 'inputCategoryCode'
    | 'requestId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatedRequest: $SingleLinkAccessor<CollectionRequest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClassificationId'
     */
    readonly classificationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ClassificationResult'
     */
    readonly classificationResult: $PropType['string'] | undefined;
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
     *   display name: 'EvaluatedAt'
     */
    readonly evaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluatorId'
     */
    readonly evaluatorId: $PropType['string'] | undefined;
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
     *   display name: 'GovernorCheckPassed'
     */
    readonly governorCheckPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InputCategoryCode'
     */
    readonly inputCategoryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HazardClassificationRecord, HazardClassificationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HazardClassificationRecord.Props = keyof HazardClassificationRecord.Props,
  > = $Osdk.Instance<HazardClassificationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HazardClassificationRecord.Props = keyof HazardClassificationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HazardClassificationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HazardClassificationRecord';
  primaryKeyApiName: 'classificationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HazardClassificationRecord.ObjectSet;
    props: HazardClassificationRecord.Props;
    linksType: HazardClassificationRecord.Links;
    strictProps: HazardClassificationRecord.StrictProps;
    requiredProps: 'classificationId';
    apiName: 'HazardClassificationRecord';
    description: 'An immutable audit record of hazard classification decisions made during the intake and governance pipeline.';
    displayName: 'Hazard Classification Record';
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
      evaluatedRequest: $ObjectMetadata.Link<CollectionRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'classificationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClassificationId'
       */
      classificationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassificationResult'
       */
      classificationResult: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EvaluatedAt'
       */
      evaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluatorId'
       */
      evaluatorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernorCheckPassed'
       */
      governorCheckPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InputCategoryCode'
       */
      inputCategoryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HazardClassificationRecord';
    status: 'ACTIVE';
    titleProperty: 'classificationId';
    type: 'object';
    visibility: undefined;
  };
}

export const HazardClassificationRecord = {
  type: 'object',
  apiName: 'HazardClassificationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'classificationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HazardClassificationRecord',
  },
} satisfies HazardClassificationRecord & { internalDoNotUseMetadata: { rid: string } } as HazardClassificationRecord;
