"""Line events from trusted recorded blocks. Only changed values are stored."""
import sys

NOTES={
 'model.train()':'Enable training behaviour. Dropout will now mask a fresh selection of entries.',
 'for epoch in range(epochs):':'Request the next complete pass. The epoch counter starts at zero.',
 'for epoch in range(100):':'Request another pass, stopping after 100. No training row belongs to validation.',
 'for inputs, targets in loader:':'Fetch one batch. Unpack the first tensor into inputs and the second into targets.',
 'opt.zero_grad()':'Clear old contributions before computing this batch. Otherwise gradients from earlier updates can accumulate.',
 'predictions = model(inputs)':'Run the batch through the current weights. A prediction has no knowledge of the target.',
 'loss = (predictions - targets).square().mean()':'Subtract matching targets, square each difference and average. This produces one differentiable number.',
 'loss = (model(x) - y).square().mean()':'Predict the noisy training readings. Square each difference from y and average across rows.',
 'loss.backward()':'Follow the computation backwards. The weight stays fixed while its gradient is populated.',
 'opt.step()':'Apply the optimiser to the stored gradients. Compare the weight here with its value at the next event.',
 'history.append(loss.item())':'Extract the pre-update loss as a Python number and append it to the list.',
 'model.eval()':'Use evaluation behaviour. This changes dropout without turning off gradient tracking.',
 'with torch.no_grad():':'Enter or leave the indented region. Operations inside it do not create a backward graph.',
 'score = (model(valid) - valid.square()).square().mean().item()':'Predict validation heights and measure mean squared error against their clean targets. No update is allowed here.',
 'if score < best:':'Check for a new low. Only a smaller validation loss should replace the saved model.',
 'best = score':'Remember this lower validation error for the next comparison.',
 'stop = epoch + 1':'Convert the zero-based index to the number of completed epochs.',
 'checkpoint = deepcopy(model.state_dict())':'Copy the current parameters. A reference to the live tensors would change during the next step.',
}

def execute(code,scope,describe):
    if '\n' not in code:
        exec(code,scope)
        return []
    previous={}
    seen=set()
    events=[]
    lines=code.splitlines()
    def trace(frame,event,arg):
        if frame.f_code.co_filename!='<lesson>' or frame.f_code.co_name!='<module>':
            return
        if event not in ('line','return'):
            return trace
        now={}
        for name in ('epoch','inputs','targets','predictions','loss','history','score','best','stop','output','result','validation','x','y','train','width','depth'):
            if name in frame.f_locals:
                obj=frame.f_locals[name]
                if name not in previous or name not in ('x','y'):
                    now[name]=type(obj).__name__+' '+str(describe(obj))[:160]
        model=frame.f_locals.get('model')
        if model is not None and hasattr(model,'training'):
            p=next(model.parameters())
            now['first weight']=str(round(p.detach().flatten()[0].item(),7))
            now['its gradient']='None' if p.grad is None else str(round(p.grad.flatten()[0].item(),7))
            now['training']=str(model.training)
        line=frame.f_lineno if event=='line' else 0
        note=NOTES.get(lines[line-1].strip(),'') if line else 'Block complete. The next outer step uses these values.'
        events.append([line,{k:v for k,v in now.items() if previous.get(k)!=v},note if line not in seen else ''])
        seen.add(line)
        previous.update(now)
        return trace
    compiled=compile(code,'<lesson>','exec')
    sys.settrace(trace)
    try:
        exec(compiled,scope)
    finally:
        sys.settrace(None)
    return events
