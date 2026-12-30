Blockly.defineBlocksWithJsonArray([
{
  "type": "wait_until",
  "tooltip": "Waits until something happens.",
  "helpUrl": "",
  "message0": "wait until %1 happens %2 do %3",
  "args0": [
    {
      "type": "input_value",
      "name": "waitoperator",
      "check": "Boolean"
    },
	{
      "type": "input_dummy"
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
  var waituntil_statement = Blockly.JavaScript.statementToCode(block, 'waitstatement', javascript.Order.ATOMIC);
  var code = 'setInterval(() => { if ' + waituntil_operator + ' { clearInterval(); ' + waituntil_statement + ' } else { clearInterval("myInterval");} }, 20);\n';
  return code;
};
