Blockly.defineBlocksWithJsonArray([
{
    "type": "logic_valid",
    "message0": "valid",
    "output": null,
    "tooltip": "Returns true.",
    "helpUrl": "",
    "colour": 210
},
{
    "type": "math_niche_constant",
    "message0": "%1",
	"args0": [
    {
      "type": "field_dropdown",
      "name": "niche_constant",
      "options": [
        [
          "ε",
          "Number.EPSILON"
        ],
		[
          "-ε",
          "(0 - Number.EPSILON)"
        ],
        [
          "-∞",
          "-Infinity"
        ],
		[
          "NaN",
          "Number.NaN"
        ]
      ]
    }
    ],
    "output": null,
    "tooltip": "Return one of the niche constants: ε (smallest non-zero), -∞ (negative infinity), -ε (negative epsilon), or NaN (not-a-number).",
    "helpUrl": "",
    "colour": 225
},
{
  "type": "something_brackets",
  "tooltip": "",
  "helpUrl": "",
  "message0": "( %1 %2 ) %3",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    },
    {
      "type": "input_value",
      "name": "something"
    },
    {
      "type": "input_end_row",
      "name": ""
    }
  ],
  "output": null,
  "colour": 225
},
{
  "type": "scratch_pick_random",
  "tooltip": "Returns a pseudorandom number between the range of the two input numbers with approximately uniform probability.",
  "helpUrl": "https://en.scratch-wiki.info/wiki/Pick_Random_()_to_()",
  "message0": "pick random %1 to %2",
  "args0": [
    {
      "type": "input_value",
      "name": "smallest",
      "check": "Number"
    },
    {
      "type": "input_value",
      "name": "largest",
      "check": "Number"
    }
  ],
  "output": null,
  "colour": 120,
  "inputsInline": true
},
{
  "type": "something_enter_anything",
  "tooltip": "Enter anything here.",
  "helpUrl": "";
  "message0": "· %1 ·",
  "args0": [
    {
      "type": "input_value",
      "name": "anything",
      "check": null
    },
  ]
  "output": null,
  "colour": 120,
  "inputsInline": true
},
{
  "type": "something_placeholder_text",
  "tooltip": "",
  "helpUrl": "",
  "message0": " %1 ",
  "args0": [
    {
      "type": "field_input",
      "name": "text",
      "text": "abc"
    },
  ],
  "output": null,
  "colour": 180,
  "inputsInline": true
}
]);
Blockly.JavaScript['logic_valid'] = function(block) {
  return ['true', Blockly.JavaScript.ORDER_ATOMIC];
};
Blockly.JavaScript['something_brackets'] = function(block) {
  var value_something = Blockly.JavaScript.valueToCode(block, 'something', javascript.Order.ATOMIC);
  var code = '(' + value_something + ')';
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};
Blockly.JavaScript['scratch_pick_random'] = function(block) {
  var value_smallest = Blockly.JavaScript.valueToCode(block, 'smallest', javascript.Order.ATOMIC);
  var value_largest = Blockly.JavaScript.valueToCode(block, 'largest', javascript.Order.ATOMIC);
  var code = 'Math.floor(Math.random() * (' + value_largest + ' - (' + value_smallest + ' - (Math.random() + 0.5))) + ' + value_smallest + ')';
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};
Blockly.JavaScript['math_niche_constant'] = function(block) {
  var dropdown_niche_constant = block.getFieldValue('niche_constant');
  var code = '' + dropdown_niche_constant + '';
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};
Blockly.JavaScript['something_enter_anything'] = function(block) {
  var value_anything = Blockly.JavaScript.valueToCode(block, 'anything', javascript.Order.ATOMIC);
  var code = '' + value_anything + '';
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};
Blockly.JavaScript['something_placeholder_text'] = function(block) {
  var field_text = Blockly.JavaScript.valueToCode(block, 'text', javascript.Order.ATOMIC);
  var code = '' + field_text + '';
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};