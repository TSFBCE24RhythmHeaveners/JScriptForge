Blockly.defineBlocksWithJsonArray([
{
  "type": "wait_until",
  "tooltip": "Waits until something happens.",
  "helpUrl": "",
  "message0": "wait until %1 do %2",
  "args0": [
    {
      "type": "input_value",
      "name": "waitoperator",
      "check": "Boolean"
    },
    {
      "type": "input_statement",
      "name": "waitstatement"
    }
  ],
  "previousStatement": null,
  "colour": 120
}
]);
Blockly.JavaScript['wait_until'] = function(block) {
  var waituntil_operator = Blockly.JavaScript.valueToCode(block, 'waitoperator', javascript.Order.ATOMIC);
  var waituntil_statement = Blockly.JavaScript.valueToCode(block, 'waitstatement', javascript.Order.ATOMIC);
  var code = 'const timer = setInterval(() => {\n  if (' + waituntil_operator + ' == true) {\n    clearInterval(timer);\n    ' + waituntil_statement + ';\n  }\n}, 400);\n';
  return code;
};

