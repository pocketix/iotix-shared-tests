// Every evaluation fixture, for the editors' Cypress specs, which cannot list
// a directory. iotix-node reads the directory itself and fails if a fixture
// is missing here.
import language from "./language.json";
import irrigation from "./irrigation.json";
import retention from "./retention.json";
import divisionByZero from "./invalid/division-by-zero.json";
import emptyBlock from "./invalid/empty-block.json";
import incompleteExpression from "./invalid/incomplete-expression.json";
import malformedCommand from "./invalid/malformed-command.json";
import malformedWrite from "./invalid/malformed-write.json";
import nonNumericArithmetic from "./invalid/non-numeric-arithmetic.json";
import nonNumericCommandIds from "./invalid/non-numeric-command-ids.json";
import runawayLoop from "./invalid/runaway-loop.json";
import twoElseBranches from "./invalid/two-else-branches.json";
import unknownStatement from "./invalid/unknown-statement.json";
import unresolvedReference from "./invalid/unresolved-reference.json";
import unsupportedFunction from "./invalid/unsupported-function.json";
import unsupportedSyntax from "./invalid/unsupported-syntax.json";

export { language };

export const fixtures = {
  "irrigation.json": irrigation,
  "retention.json": retention,
  "invalid/division-by-zero.json": divisionByZero,
  "invalid/empty-block.json": emptyBlock,
  "invalid/incomplete-expression.json": incompleteExpression,
  "invalid/malformed-command.json": malformedCommand,
  "invalid/malformed-write.json": malformedWrite,
  "invalid/non-numeric-arithmetic.json": nonNumericArithmetic,
  "invalid/non-numeric-command-ids.json": nonNumericCommandIds,
  "invalid/runaway-loop.json": runawayLoop,
  "invalid/two-else-branches.json": twoElseBranches,
  "invalid/unknown-statement.json": unknownStatement,
  "invalid/unresolved-reference.json": unresolvedReference,
  "invalid/unsupported-function.json": unsupportedFunction,
  "invalid/unsupported-syntax.json": unsupportedSyntax,
};
