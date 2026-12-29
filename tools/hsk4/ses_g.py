import sherpa_onnx,glob,numpy as np,time,sys,json,re
D=glob.glob('/home/claude/tts/m/kokoro*')[0]
T=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=D+'/model.onnx',voices=D+'/voices.bin',tokens=D+'/tokens.txt',data_dir=D+'/espeak-ng-data',dict_dir=D+'/dict',lexicon=D+'/lexicon-us-en.txt,'+D+'/lexicon-zh.txt'),num_threads=8),rule_fsts=','.join(D+'/'+x for x in('date-zh.fst','number-zh.fst'))))
S=glob.glob('/home/claude/asr/sherpa*')[0]
R=sherpa_onnx.OfflineRecognizer.from_sense_voice(model=S+'/model.onnx',tokens=S+'/tokens.txt',language='zh',use_itn=False,num_threads=8)
def ses(t,sid,hiz=.92):
    a=T.generate(t,sid=sid,speed=hiz);return np.array(a.samples,dtype=np.float32),a.sample_rate
def duy(x,sr):
    s=R.create_stream();s.accept_waveform(sr,x);R.decode_stream(s);return s.result.text
N=dict(zip('0123456789','零一二三四五六七八九'))
def sade(t):
    t=re.sub(r'(\d)(\d)秒',lambda m:('' if m[1]=='1' else N[m[1]])+'十'+('' if m[2]=='0' else N[m[2]])+'秒',t);t=re.sub(r'\d',lambda m:N[m[0]],t)
    return re.sub('[^\u4e00-\u9fff]','',t)
