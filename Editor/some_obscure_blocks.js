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
  "type": "math_logarithm_base",
  "tooltip": "Logarithm base (X) of (Y).",
  "helpUrl": "",
  "message0": "logarithm base %1 of %2",
  "args0": [
    {
      "type": "input_value",
      "name": "base",
      "check": "Number"
    },
    {
      "type": "input_value",
      "name": "antilog",
      "check": "Number"
    }
  ],
  "output": null,
  "colour": 225,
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
  var code = 'Math.min(Math.max(Math.floor(Math.random() * (' + value_largest + ' - (' + value_smallest + ' - (Math.random() + 0.5))) + ' + value_smallest + '), ' + value_smallest + '), ' + value_largest + ')';
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};
Blockly.JavaScript['math_niche_constant'] = function(block) {
  var dropdown_niche_constant = block.getFieldValue('niche_constant');
  var code = '' + dropdown_niche_constant + '';
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};
Blockly.JavaScript['math_logarithm_base'] = function(block) {
  var value_base = Blockly.JavaScript.valueToCode(block, 'base', javascript.Order.ATOMIC);
  var value_antilog = Blockly.JavaScript.valueToCode(block, 'antilog', javascript.Order.ATOMIC);
  var code = '' + value_base + ' == (2) ? Math.log2(' + value_antilog + ') : (' + value_base + ' == Math.E ? Math.log(' + value_antilog + ') : (' + value_base + ' == (10) ? Math.log10(' + value_antilog + ') : Math.log(' + value_antilog + ') / Math.log(' + value_base + ')));';
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};