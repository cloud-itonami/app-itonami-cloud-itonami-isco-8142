import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerAdvisorRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorVersion: {
      displayName: 'AdvisorVersion';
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
    graphState: {
      displayName: 'GraphState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastRunTimestamp: {
      displayName: 'LastRunTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    physicsSolverActive: {
      displayName: 'PhysicsSolverActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recommendationScore: {
      displayName: 'RecommendationScore';
      multiplicity: false;
      nullable: false;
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
   * Initiates a new advisor cycle through the state graph (intake → advise → govern → decide).
   */
  export interface Params {
    readonly advisorVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphState?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastRunTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly physicsSolverActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recommendationScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new advisor cycle through the state graph (intake → advise → govern → decide).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerAdvisorRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerAdvisorRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new advisor cycle through the state graph (intake → advise → govern → decide).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advisorVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [graphState]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRunTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [physicsSolverActive]
 * @param {ActionParam.PrimitiveType<"double">} recommendationScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerAdvisorRun extends ActionDefinition<triggerAdvisorRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerAdvisorRun';
    description: 'Initiates a new advisor cycle through the state graph (intake → advise → govern → decide).';
    displayName: 'Trigger Advisor Run';
    modifiedEntities: {
      CoordinationAdvisor: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerAdvisorRun.ParamsDefinition;
    rid: 'ri.action.trigger-advisor-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-advisor-run';

    signatures: triggerAdvisorRun.Signatures;
  };
  apiName: 'triggerAdvisorRun';
  type: 'action';
  unsanitizedApiName: 'trigger-advisor-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerAdvisorRun: triggerAdvisorRun = {
  apiName: 'triggerAdvisorRun',
  type: 'action',
  unsanitizedApiName: 'trigger-advisor-run',
  osdkMetadata: $osdkMetadata,
};
