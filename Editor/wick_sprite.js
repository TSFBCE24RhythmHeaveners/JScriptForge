Blockly.defineBlocksWithJsonArray([
{
  "type": "wick_xpos_set",
  "message0": "set x-position to %1",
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
  "helpUrl": "",
  "inputsInline": false
},{
  "type": "wick_ypos_set",
  "message0": "set y-position to %1",
  "args0": [
    {
      "type": "input_value",
      "name": "ypos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's Y-position.",
  "helpUrl": "",
  "inputsInline": false
},
]);
Blockly.JavaScript['wick_xpos_set'] = function(block) {
  var sprite_xposition_set = Blockly.JavaScript.valueToCode(block, 'xpos', javascript.Order.ATOMIC);
  var code = 'this.x = (' + sprite_xpos_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_ypos_set'] = function(block) {
  var sprite_ypos_set = Blockly.JavaScript.valueToCode(block, 'ypos', javascript.Order.ATOMIC);
  var code = 'this.y = (' + sprite_ypos_set + ');\n';
  return code;
};