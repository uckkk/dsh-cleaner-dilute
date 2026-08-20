import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "清洁剂稀释";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "cleaner_dilute",
    description: "清洁剂稀释：按参数精确计算，返回明确建议。",
    parameters: {"concentrate_ml":{"type":"number","required":true,"description":"原液毫升数"},"ratio":{"type":"number","description":"稀释比（1:X），默认20"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const concentrate = Number(a.concentrate_ml), ratio = Number(a.ratio || 20);
  const water = concentrate * ratio;
  const total = concentrate + water;
  return { output: { concentrate_ml: concentrate, ratio: "1:" + ratio, water_ml: water, total_ml: total, note: "稀释比例：1:20=1份原液+20份水。84消毒液一般1:100（擦拭），洁厕灵不与其他清洁剂混用（产生氯气）。" } };
})(args),
  }));
}

export { apply, inject, name };
