Blockly.defineBlocksWithJsonArray([
{
  "type": "wick_xpos_set",
  "message0": "set x to %1",
  "args0": [
    {
      "type": "input_value",
      "name": "xpos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's X-position.",
  "helpUrl": ""
}
]);
Blockly.JavaScript['wick_xpos_set'] = function(block) {
  var sprite_xpos_set = Blockly.JavaScript.valueToCode(block, 'xpos', javascript.Order.ATOMIC);
  var code = 'this.gotoAndPlay(' + sprite_xpos_set + ');\n';
  return code;
};