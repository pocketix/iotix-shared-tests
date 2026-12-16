// Every evaluation fixture, for the editors' Cypress specs, which cannot list
// a directory. iotix-node reads the directory itself and fails if a fixture
// is missing here. The language-*.json files are not fixtures: fixtures name
// the one they are validated against in their "language" field.
import language from "./language.json";
import irrigation from "./irrigation.json";
import retention from "./retention.json";
import retentionHysteresis from "./retention-hysteresis.json";
import capabilityRemoved from "./invalid/capability-removed.json";
import commandWithChildren from "./invalid/command-with-children.json";
import divisionByZero from "./invalid/division-by-zero.json";
import emptyBlock from "./invalid/empty-block.json";
import incompleteExpression from "./invalid/incomplete-expression.json";
import malformedCommand from "./invalid/malformed-command.json";
import malformedWrite from "./invalid/malformed-write.json";
import missingCondition from "./invalid/missing-condition.json";
import nestingParent from "./invalid/nesting-parent.json";
import nestingPosition from "./invalid/nesting-position.json";
import nonNumericArithmetic from "./invalid/non-numeric-arithmetic.json";
import nonNumericCommandIds from "./invalid/non-numeric-command-ids.json";
import runawayLoop from "./invalid/runaway-loop.json";
import twoElseBranches from "./invalid/two-else-branches.json";
import unknownCommand from "./invalid/unknown-command.json";
import unknownDevice from "./invalid/unknown-device.json";
import unknownParameter from "./invalid/unknown-parameter.json";
import unknownStatement from "./invalid/unknown-statement.json";
import unresolvedReference from "./invalid/unresolved-reference.json";
import unsupportedFunction from "./invalid/unsupported-function.json";
import unsupportedSyntax from "./invalid/unsupported-syntax.json";
import writeWrongType from "./invalid/write-wrong-type.json";
import wrongArgumentType from "./invalid/wrong-argument-type.json";
import wrongArity from "./invalid/wrong-arity.json";

export { language };

export const fixtures = {
  "irrigation.json": irrigation,
  "retention.json": retention,
  "retention-hysteresis.json": retentionHysteresis,
  "invalid/capability-removed.json": capabilityRemoved,
  "invalid/command-with-children.json": commandWithChildren,
  "invalid/division-by-zero.json": divisionByZero,
  "invalid/empty-block.json": emptyBlock,
  "invalid/incomplete-expression.json": incompleteExpression,
  "invalid/malformed-command.json": malformedCommand,
  "invalid/malformed-write.json": malformedWrite,
  "invalid/missing-condition.json": missingCondition,
  "invalid/nesting-parent.json": nestingParent,
  "invalid/nesting-position.json": nestingPosition,
  "invalid/non-numeric-arithmetic.json": nonNumericArithmetic,
  "invalid/non-numeric-command-ids.json": nonNumericCommandIds,
  "invalid/runaway-loop.json": runawayLoop,
  "invalid/two-else-branches.json": twoElseBranches,
  "invalid/unknown-command.json": unknownCommand,
  "invalid/unknown-device.json": unknownDevice,
  "invalid/unknown-parameter.json": unknownParameter,
  "invalid/unknown-statement.json": unknownStatement,
  "invalid/unresolved-reference.json": unresolvedReference,
  "invalid/unsupported-function.json": unsupportedFunction,
  "invalid/unsupported-syntax.json": unsupportedSyntax,
  "invalid/write-wrong-type.json": writeWrongType,
  "invalid/wrong-argument-type.json": wrongArgumentType,
  "invalid/wrong-arity.json": wrongArity,
};
