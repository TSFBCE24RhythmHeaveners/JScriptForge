Blockly.defineBlocksWithJsonArray([
{
    "type": "logic_valid",
    "message0": "valid",
    "output": null,
    "tooltip": "Returns true.",
    "helpUrl": "",
    "colour": 210
}
]);
Blockly.JavaScript['logic_valid'] = function(block) {
  return ['true', Blockly.JavaScript.ORDER_ATOMIC];
};
