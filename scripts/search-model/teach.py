import numpy as np,onnxruntime as ort,glob
from tokenizers import Tokenizer
T=Tokenizer.from_file(glob.glob('/home/claude/v34/ml/package/**/tokenizer.json',recursive=True)[0]); T.enable_truncation(64); T.enable_padding()
S=ort.InferenceSession(glob.glob('/home/claude/v34/ml/package/**/*.onnx',recursive=True)[0]); N=[i.name for i in S.get_inputs()]
def enc(Q,bs=64):
    out=[]
    for i in range(0,len(Q),bs):
        e=T.encode_batch(list(Q[i:i+bs])); d={'input_ids':np.array([x.ids for x in e],dtype=np.int64),'attention_mask':np.array([x.attention_mask for x in e],dtype=np.int64)}; d['token_type_ids']=np.zeros_like(d['input_ids'])
        h=S.run(None,{k:d[k] for k in N})[0]; 
        if h.ndim==3: m=d['attention_mask'][...,None]; h=(h*m).sum(1)/m.sum(1)
        out.append(h/np.linalg.norm(h,axis=1,keepdims=True))
    return np.concatenate(out)
