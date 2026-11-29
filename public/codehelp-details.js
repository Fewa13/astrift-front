// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
const e=(syntax,zh,en,example=null)=>({syntax,zh,en,example});
export const MAP_HELP_EVENTS=[
 ['join','when join','真正进入时执行，重连不重跑；无额外事件属性。','Runs on a real visit, not reconnection; no extra event properties.'],
 ['kill','when kill any|kind','按怪物种类匹配；无 event.kind/event.level，不能凭空读取它们。','Filters monster kind; event.kind/event.level are not supplied.'],
 ['npc','when npc any|id','按已完成对话的NPC编号匹配；无额外属性。','Filters the completed NPC dialogue ID; no extra properties.'],
 ['timer','when timer seconds','整数1–3600秒；在线心跳检查，不保证精确频率，不补跑离线次数。','Integer 1–3600 seconds; online heartbeat checks, not precise scheduling or offline catch-up.'],
 ['zone','when zone X Z radius','X/Z为有限常量，半径>0；按玩家水平位置进入圆区时触发。','Finite constant X/Z and radius >0; triggers on entering the horizontal circle.'],
 ['leavezone','when leavezone X Z radius','从已记录的区域内离开时触发；初次在区域外不会触发。','Triggers after leaving a previously recorded inside state, not initially standing outside.'],
 ['button','when button id','必须先创建该按钮及父面板且都可见；同面板输入先提交；event.value通常为空，不是按钮编号。','Create the visible button and parent first. Panel inputs are submitted first; event.value is normally empty, not the button ID.'],
 ['interact','when interact objectId','精确匹配物体编号，any不是通配符；event.object和event.key均为该编号；水平7米、高差5米内且无遮挡。','Exact object ID; any is not a wildcard. event.object and event.key both contain the ID; within 7m horizontally, 5m vertically, with line of sight.'],
 ['key','when key KeyG','仅KeyG/KeyH/KeyJ/KeyK/KeyL/KeyO/KeyP/KeyU/KeyV/KeyB/KeyN/KeyT；event.key和event.object均为键码。','Only KeyG/KeyH/KeyJ/KeyK/KeyL/KeyO/KeyP/KeyU/KeyV/KeyB/KeyN/KeyT; event.key and event.object both hold the key code.'],
 ['hurt','when hurt','event.amount为真实扣血量，event.source为monster/player/environment；不能读取未提供的攻击者编号。','event.amount is actual HP lost; event.source is monster/player/environment. No attacker ID is supplied.'],
 ['death','when death','同hurt的amount/source；不会自动复活，heal不能让死亡玩家复活。','Same amount/source as hurt; does not automatically revive, and heal cannot revive a dead player.'],
 ['respawn','when respawn','正常复活完成后执行；无额外属性。','Runs after normal respawn; no extra properties.'],
 ['phase','when phase phaseId','精确阶段编号；读round.phase等，未提供event.phase。按每名玩家的阶段版本检查触发。','Exact phase ID; read round.phase, not event.phase. Checked per player against the phase revision.'],
 ['input','when input id','服务器提交并验证的输入改变后执行；event.value为该控件当前值，也可读input.id。','Runs after a validated input change; event.value is its current value, also readable as input.id.'],
 ...['sit','stand','lie'].map(id=>[id,`when ${id} [any|objectId]`,'可省略筛选或用any；按家具物体编号匹配；event.object为物体编号。','Optional filter or any; matches furniture object ID, supplied in event.object.']),
 ...['plant','water','harvest'].map(id=>[id,`when ${id} [any|cropId]`,'按作物编号（如carrot，不是garden_carrot）匹配；event.object为物体编号、event.slot为种植位编号、event.amount为数量。','Filters crop ID (carrot, not garden_carrot); event.object is the object ID, event.slot the planting slot, event.amount the quantity.']),
 ['cook','when cook [any|recipeId]','按料理食谱编号匹配；event.object/slot/amount为物体、位置和数量。','Filters cooking recipe ID; event.object/slot/amount supply object, slot and quantity.']
];
export const MAP_HELP_SIGNATURES=`item id "中文" "English"
recipe id outputItem quantity ingredientItem quantity ...
loot id item quantity weight ...
when event arguments ... / end
function name [parameter ...] / end
let name expression
save name expression
set name expression
add name expression
shared name expression
addshared name expression
if expression / else if expression / else / end
repeat expression / end
call functionName [expression ...] [-> resultName]
return [expression]
give itemId quantity
take itemId quantity
message "中文" "English"
teleport X feetY Z
heal amount
spawn kind level X feetY Z
show objectId
hide objectId
open objectId
close objectId
move objectId X Y Z
task id "中文" "English"
complete id
untask id
panel id X% Y% width% height% "中文" "English"
text id panelId "中文" "English"
button id panelId "中文" "English"
uishow id
uihide id
uiremove id
checkpoint X feetY Z
clearcheckpoint
deathitems keep|clear
deathloss itemId count
effect id kind X Y Z seconds
stopeffect id
sound id kind X Y Z volume pitch seconds
stopsound id
sky "#RRGGBB"
fog "#RRGGBB" density
environmentreset
round phaseId seconds
stage number
nextstage
resetround
stat speed|jump|health|damage value
resetstats
craft recipeId count
roll lootId count
input id panelId text|number|check|select "中文" "English" default
option inputId value "中文" "English"
progress id panelId value maximum "中文" "English"`;
export const CODE_HELP_DETAILS=[
{id:'syntax-details',name:['语法细节与表达式','Syntax & expressions'],entries:[
 e('Identifiers / subtraction spacing','标识符1–32字符，英文字母开头，其后允许英文字母、数字、_、-；区分大小写，不允许constructor、prototype、__proto__。score-1可能被读成一个变量，减法请写score - 1；多参数指令中的复合表达式用括号分组。参数位置不能省略；文档中的[]、|、…是说明符号，不照抄。','Identifiers: 1–32 characters, starting with an ASCII letter, followed by ASCII letters/digits/_/-. Case-sensitive; constructor, prototype and __proto__ are forbidden. score-1 may be a single variable; write score - 1 for subtraction. Group compound arguments in parentheses. Do not omit positional arguments. [] / | / … in signatures are notation, not literal code.',`when join
  let score 10
  let result score - 1
  message "结果：{result}" "Result: {result}"
end`),
 e('number / string / boolean / # comment','数值包括小数与科学计数法（1e6），有限且在±1000000000内；字符串用JSON双引号及转义，最多1000个UTF-16码元；true/false为布尔值。未定义普通变量、物品或事件属性读为0；未知player属性报错。#只支持整行注释，不能跟在指令后；颜色字符串中的#不是注释。','Numbers include decimals and scientific notation (1e6), finite within ±1000000000. Strings use JSON double quotes/escapes, at most 1000 UTF-16 code units; booleans are true/false. Missing ordinary variables, items or event fields read as 0; unknown player fields throw. # comments occupy a whole line, not the end of a command; quoted # colors are not comments.',`# A full-line comment
when join
  let million 1e6
  let ready true
  let label "Map"
end`),
 e('Operators, precedence & short-circuit','优先级由高到低：一元+ - ! not；* / %；+ -；> >= < <=；== !=；and &&；or ||。同级左结合。逻辑短路并返回布尔值，按真假性判断（0和空串为假）；==/!=不转换类型；大小比较只接受同类型数值或字符串。+遇到字符串会拼接，其余算术要求数值；除以0或结果超范围报错。','Highest to lowest: unary + - ! not; * / %; + -; > >= < <=; == !=; and &&; or ||. Equal precedence is left-associative. Logic short-circuits to booleans; 0 and empty text are false. Equality is strict; ordering requires matching number/string types. + concatenates if either side is text; other arithmetic requires numbers. Division by zero or out-of-range results throw.',`when join
  let score 10
  if score > 0 && !(score == 20)
    message "符合条件" "Condition met"
  end
end`),
 e('Function expressions / call / return','自定义函数可直接用于表达式，不必call；参数按值传入，数量必须一致，最多8个；可先调用后定义。函数内let和call返回变量为局部，return可提前退出，未return默认0。函数名不得与random/min/max/abs/floor/ceil/round/clamp/len重名；调用深度最多8。','Custom functions work directly in expressions; call is optional. Arguments are passed by value with exact arity, up to 8; forward definitions work. let and call results inside functions are local. return exits early; falling through returns 0. Names random/min/max/abs/floor/ceil/round/clamp/len are reserved; maximum call depth 8.',`function twice amount
  return amount * 2
end
when join
  let result twice(10)
  let bonus (twice(5) + 100)
  message "结果：{result}，奖励：{bonus}" "Result: {result}, bonus: {bonus}"
end`),
 e('Built-in functions: exact arguments','random(min,max)：两个整数，包含两端且max≥min；min/max：至少一个数值；abs/floor/ceil/round：恰好一个数值；clamp(value,min,max)：三个数值且max≥min；len(text)：一个字符串，按Unicode码点计数。函数调用和每个参数表达式都消耗预算。','random(min,max): two integers, inclusive, max≥min. min/max: at least one number. abs/floor/ceil/round: exactly one number. clamp(value,min,max): three numbers, max≥min. len(text): one string, counted by Unicode code points. Calls and every argument expression consume budget.'),
 e('items.id alias / live templates','脚本表达式和message模板支持item.id与items.id。实时UI和任务标题模板请使用item.id：它们当前不解析items.id，也不暴露event.*。$name与name可用于表达式，{name}与{$name}用于字符串插值。表达式中的双引号字符串不会自动插值；message和实时UI/任务文本按各自上下文插值。','Script expressions and message templates accept both item.id and items.id. Use item.id in live UI/task templates: these currently do not resolve items.id or expose event.*. Expressions accept name/$name; text templates accept {name}/{$name}. A quoted expression string is not automatically interpolated; message and live UI/tasks interpolate in their respective contexts.'),
 e('All read-only built-ins','player.hp/maxhp/x/y/z/level/name/map；player.y是脚底高度。item.id（表达式还支持items.id）、shared.name、input.id；round.phase/stage/number/started/until/revision/remaining，started/until为毫秒时间戳，remaining为剩余整秒（向上取整）。缺失round/input/event字段返回0。事件属性仅在当前事件运行期间提供，见事件属性索引。不要定义与命名空间冲突的变量。','player.hp/maxhp/x/y/z/level/name/map; player.y is feet height. item.id (items.id also in expressions), shared.name, input.id. round.phase/stage/number/started/until/revision/remaining: started/until are millisecond timestamps; remaining rounds remaining seconds up. Missing round/input/event fields return 0. Event fields exist only during their event; see the event index. Avoid namespace-conflicting variable names.')
]},
{id:'event-context',name:['全部21种事件及属性','All 21 events & fields'],entries:MAP_HELP_EVENTS.map(([,syntax,zh,en])=>e(syntax+' … end',zh,en))},
{id:'runtime-details',name:['运行规则、限制与不支持项','Execution, limits & unsupported features'],entries:[
 e('128 operations ≠ 128 lines','一次事件分发中所有匹配的when块共用128次预算。每条执行指令、每个表达式节点、每次函数调用均计数；循环体每轮重复计数。16次循环内包含多个表达式可能超限，不是写满128行才超限。超限中止并记录行号。repeat只接受0–16整数；块嵌套最多7层（包含外层when/function），表达式长度2000字符、256个Token、解析深度32。','All matching when blocks in one event dispatch share 128 operations. Every executed command, expression node and function call counts; loops pay again on each iteration. A 16-iteration loop with several expressions can exceed it well below 128 lines. Exceeding it aborts with a line number. repeat requires an integer 0–16. Maximum 7 open blocks including when/function; expressions: 2000 characters, 256 tokens, parser depth 32.'),
 e('Definition, item & UI limits','整个脚本最多16000字符、32个when事件块、32个函数；不是21个事件块上限。item最多128种，名称每语种80字符；recipe最多64种，loot最多32张，数量/权重1–999999整数；craft/roll次数1–16。物品堆叠最多999999，give饱和到上限，take不足报错；制作和抽取先校验整批物品变化，不能部分扣材料。每人每图最多6面板、40个UI元素（含面板）、8个任务；选项最多30个且值唯一。','Whole source: 16000 characters, 32 when blocks, 32 functions (21 is the number of event types, not the handler limit). Up to 128 item types with 80-character names per language, 64 recipes, 32 loot tables; quantities/weights integer 1–999999; craft/roll counts 1–16. Item stacks cap at 999999; give saturates, take rejects shortages. Craft/roll validate the entire batch before committing balances. Per player/map: 6 panels, 40 UI elements including panels, 8 tasks; up to 30 unique select options.'),
 e('Effects, sound & positional bounds','effect和sound：X/Z在±10000内、Y在0–500内；这不是传送或移动物体可以越出地图的许可。所有位置动作仍受实际边界和碰撞检查；传送和检查点额外要求安全落脚地面，不要把这些规则误当成所有指令都相同。物体/NPC编号必须先在编辑器中放置，不是代码创建；示例中的gate/door按需替换为实际编号。','effect/sound X/Z: ±10000, Y: 0–500. These bounds do not permit teleports or object moves outside the map. Position actions still validate real boundaries/collision; teleport/checkpoint additionally require a safe surface. Do not assume all positional commands have identical validation. Place referenced objects/NPCs in the editor first; replace example gate/door IDs with real IDs.'),
 e('Validation vs runtime errors','编译检查验证语法、参数数目、已声明物品与函数引用；不会保证实际坐标安全、物体存在、UI父面板已执行创建、库存够用。运行错误标出源行并中止当前分发，日志最多100条，短时间重复错误可能合并。不要把脚本当作通用事务：先提交的输入、之前的事件或已经发生的外部动作不保证回滚。','Compile checks validate grammar, arity, declared item references and function references. They do not guarantee safe coordinates, existing objects, an already-created UI parent or sufficient inventory. Runtime errors include source lines and abort the dispatch; up to 100 log records, with rapid duplicates suppressed. Scripts are not general transactions: previously submitted inputs, earlier events or external side effects are not guaranteed to roll back.'),
 e('Shared state, reconnect & event timing','let为访问期间变量，函数内为局部；save/set为个人本图持久变量，shared/addshared为全图持久变量。重连保留当前访问状态，真正退出清理访问变量、UI和本图属性；不会清空个人持久变量、共享变量或本图物品。事件非实时逐帧脚本；timer/zone/phase受心跳检查，阶段变化不应假设同步递归触发下一个when。join中的shared初始化会在每次新访问覆盖全图值，首次初始化应显式判断。','let is visit-local (function-local inside a function); save/set persist per player/map; shared/addshared persist for the map. Reconnection retains visit state; actually leaving clears visit variables, UI and map modifiers, not persistent variables/shared state/map items. timer/zone/phase run on heartbeat checks, not per-frame precision; phase changes do not imply synchronous recursive dispatch. shared initialization in join overwrites map-wide state on every new visit; guard first-time initialization explicitly.'),
 e('Unsupported / forbidden','MapScript不是JavaScript、SQL或Arduino。不支持数组、对象字面量、for/while、异步、await、导入、浏览器DOM、HTML注入、网络请求、文件/系统访问或外部音频URL。不能修改官方地图、经验、装备、正常背包或其他玩家账号，不支持自定义服务端代码和突破地图等级、碰撞、奖励与权限校验。光线机关由编辑器组件配置，不存在beamcast等未列出的指令。','MapScript is not JavaScript, SQL or Arduino. No arrays/object literals, for/while, async/await/import, browser DOM, HTML injection, network/file/system access or external audio URLs. It cannot modify official maps, XP, gear, normal inventory or other accounts, run custom server code, or bypass tier/collision/reward/permission checks. Configure light puzzles with editor components; commands such as beamcast are not supported.')
]}
];
