"""Trusted browser harness for small numerical exercises, not a general REPL."""
import ast
import json
import math
import sys
import operator

ALLOWED = (ast.Module, ast.Assign, ast.Name, ast.Load, ast.Store, ast.Expr, ast.Call,
           ast.Constant, ast.BinOp, ast.UnaryOp, ast.USub, ast.UAdd, ast.Add, ast.Sub,
           ast.Mult, ast.Div, ast.Pow, ast.List, ast.Tuple, ast.Subscript, ast.For,
           ast.If, ast.Compare, ast.Eq, ast.NotEq, ast.Lt, ast.Gt, ast.LtE, ast.GtE,
           ast.FunctionDef, ast.arguments, ast.arg, ast.Return, ast.Attribute, ast.Import,
           ast.alias, ast.AugAssign, ast.Mod, ast.BoolOp, ast.And, ast.Or, ast.Not)


OPERATIONS = {'Add':operator.add,'Sub':operator.sub,'Mult':operator.mul,'Div':operator.truediv,
              'Mod':operator.mod,'Pow':operator.pow}


def arithmetic(op,a,b):
    if type(a) not in (int,float) or type(b) not in (int,float):
        raise ValueError('Use arithmetic on individual numbers. Index the list first.')
    result=OPERATIONS[op](a,b)
    if isinstance(result,int) and result.bit_length()>256:
        raise ValueError('Use smaller whole numbers.')
    if isinstance(result,float) and not math.isfinite(result):
        raise ValueError('Calculation exceeded the floating-point range.')
    return result


class NumericOperations(ast.NodeTransformer):
    def visit_BinOp(self,node):
        self.generic_visit(node)
        check = ast.Call(ast.Name('_arithmetic',ast.Load()),
                         [ast.Constant(type(node.op).__name__),node.left,node.right],[])
        return ast.copy_location(check,node)

    def visit_AugAssign(self,node):
        if not isinstance(node.target,ast.Name):
            raise ValueError('Update a variable by name.')
        old=ast.Name(node.target.id,ast.Load())
        right=ast.BinOp(old,node.op,node.value)
        return self.visit(ast.copy_location(ast.Assign([node.target],right),node))


def check(source):
    if len(source) > 3000:
        raise ValueError('Use at most 3,000 characters.')
    tree = ast.parse(source, '<practice>')
    for node in ast.walk(tree):
        error = None
        if not isinstance(node, ALLOWED):
            error = 'This practice mode does not support '+type(node).__name__+'.'
        if isinstance(node, ast.Name) and node.id.startswith('_'):
            error = 'Use a public variable name.'
        if isinstance(node, ast.Attribute) and not (
                isinstance(node.value, ast.Name) and node.value.id == 'math'
                and node.attr in ('exp','tanh','log','sqrt','sin','cos')):
            error = 'Only the listed math functions are available.'
        if isinstance(node, ast.Import):
            if len(node.names)!=1 or node.names[0].name!='math' or node.names[0].asname:
                error = 'Only import math is available.'
        if isinstance(node, ast.Constant) and (type(node.value) not in (float,int,bool)
                                               or abs(node.value)>1000000):
            error = 'Use small numbers or Boolean values.'
        if isinstance(node, ast.AugAssign) and not isinstance(node.op,(ast.Add,ast.Sub)):
            error = 'Use += or -= for short updates.'
        if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Pow):
            if not isinstance(node.right, ast.Constant) or node.right.value not in (2,3):
                error = 'Use a square or cube in this exercise.'
        if error:
            raise ValueError(f'Line {getattr(node, "lineno", 1)}. {error}')
    tree=NumericOperations().visit(tree)
    return compile(ast.fix_missing_locations(tree),'<practice>','exec')


def run(source,exercise=None):
    frames = []
    printed = []
    def display(item):
        if isinstance(item,(list,tuple)):
            if any(isinstance(x,(list,tuple)) for x in item):
                return type(item).__name__+' with '+str(len(item))+' entries'
            if len(item)>40:
                raise ValueError('Limit each list to 40 items.')
            return type(item).__name__+' '+str(item)[:180]
        if isinstance(item,(int,float,bool,range)):
            return type(item).__name__+' '+str(item)
        return type(item).__name__

    def emit(*items):
        printed.append(' '.join((display(x) if isinstance(x,(list,tuple)) and any(isinstance(i,(list,tuple)) for i in x) else str(x)[:200]) for x in items)[:240])

    def watch(frame,event,value):
        if frame.f_code.co_filename!='<practice>':
            return
        if event in ('line','return'):
            if len(frames)>=200:
                raise ValueError('Reached 200 events. Try a shorter loop.')
            scope={k:display(v) for k,v in frame.f_locals.items() if not k.startswith('_')}
            frames.append(dict(line=frame.f_lineno,scope=frame.f_code.co_name,
                               variables=scope,printed='\n'.join(printed)[-1000:],
                               event=event,result=display(value) if event=='return' else ''))
        return watch

    def limited_range(*args):
        values=range(*args)
        if len(values)>40:
            raise ValueError('Use 40 turns or fewer.')
        return values

    def load(name,*args):
        if name=='math':
            return math
        raise ImportError(name)
    scope={'_arithmetic':arithmetic,'__builtins__':dict(print=emit,range=limited_range,len=len,abs=abs,
                                min=min,max=max,sum=sum,round=round,__import__=load)}
    error=''
    answer=None
    try:
        code=check(source)
        sys.settrace(watch)
        exec(code,scope)
        if exercise:
            name,args=exercise
            if name not in scope or not callable(scope[name]):
                raise ValueError('Define the function '+name+' first.')
            answer=scope[name](*args)
            if type(answer) not in (int,float) or not math.isfinite(answer):
                answer=None
    except Exception as exc:
        tb=exc.__traceback__
        line=getattr(exc,'lineno',None)
        while tb:
            if tb.tb_frame.f_code.co_filename=='<practice>':
                line=tb.tb_lineno
            tb=tb.tb_next
        error=(f'Line {line}. ' if line else '')+type(exc).__name__+' — '+str(exc)[:250]
    finally:
        sys.settrace(None)
    return json.dumps(dict(answer=answer,frames=frames,error=error,output='\n'.join(printed)[-1000:]))

# New inputs keep exercise feedback separate from the demonstration.
TESTS = {
    'fuel':('fuel', [((4,3,1),13),((0,8,5),5),((3,-2,10),4)]),
    'team':('team', [(([2,3],[4,-1]),5),(([3],[0]),0),(([1,2,3],[1,2,3]),14)]),
    'clip':('clip', [((-4,),0),((0,),0),((2,),2)]),
    'cost':('cost', [((1,-3),5),((0,0),0),((-4,2),10)]),
    'learn':('learn', [((1,.1),4.2),((5,.1),5),((3,.25),7)]),
    'paths':('paths', [((2,3),4),((0,5),6),((-1,-1),0)]),
    'count':('count', [((2,3,1),13),((4,2,2),16),((1,1,1),4)])
}


def assess(source,task):
    if task not in TESTS:
        return run(source)
    name,cases=TESTS[task]
    for args,expected in cases:
        call=name+'('+', '.join(map(repr,args))+')'
        result=json.loads(run(source,(name,args)))
        actual=result.pop('answer',None)
        if result['error'] or not isinstance(actual,(int,float)) or not math.isclose(actual,expected,abs_tol=1e-8):
            result['feedback']=f'First failing case {call}. Expected {expected}, received {actual}.'
            result['passed']=False
            return json.dumps(result)
    result['feedback']=f'All {len(cases)} numerical cases passed. Explain why before claiming independent work.'
    result['passed']=True
    return json.dumps(result)
