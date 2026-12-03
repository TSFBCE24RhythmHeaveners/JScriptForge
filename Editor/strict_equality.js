Blockly.defineBlocksWithJsonArray([
{
  "type": "strict_equals",
  "tooltip": "≡: Return true if both inputs exactly equal each other. \n ≢: Return true if both inputs are not exactly equal to each other.",
  "helpUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality",
  "message0": "%1 %2 %3 %4",
  "args0": [
    {
      "type": "input_value",
      "name": "valueone"
    },
    {
      "type": "field_dropdown",
      "name": "equaltype",
      "options": [
        [
          "≡",
          "==="
        ],
        [
          "≢",
          "!=="
        ]
      ]
    },
    {
      "type": "input_dummy",
      "name": ""
    },
    {
      "type": "input_value",
      "name": "valuetwo"
    }
  ],
  "output": "Boolean",
  "colour": 210
}
]);
Blockly.JavaScript['strict_equals'] = function(block) {
  var value_valueone = Blockly.JavaScript.valueToCode(block, 'valueone', Blockly.JavaScript.ORDER_ATOMIC) || '0';
  var dropdown_equaltype = block.getFieldValue('equaltype');
  var value_valuetwo = Blockly.JavaScript.valueToCode(block, 'valuetwo', Blockly.JavaScript.ORDER_ATOMIC) || '0';
  var code = '' + value_valueone + ' ' + dropdown_equaltype + ' ' + value_valuetwo + '';
  return [code, Blockly.JavaScript.ORDER_NONE];
}