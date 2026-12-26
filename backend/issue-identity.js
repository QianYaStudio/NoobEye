// Custom releases are opt-in deployment configuration, separate from ordinary numbering.
export function issueValid(value,env={}){
 if(typeof value!=='string')return false;
 if(/^(00[1-9]|0[1-9][0-9]|10[0-2])$/.test(value))return true;
 return /^custom-(?:\d{3}|[1-9]\d{3,})$/.test(value)&&String(env.CUSTOM_ISSUE_IDS||'').split(',').map(v=>v.trim()).includes(value);
}
