"""Reproduce the SEM benchmark from frozen development features. Never publish the input archive."""
import itertools
import json
import sys
import numpy as np
from sklearn.ensemble import ExtraTreesRegressor

def predict_source(x, y, groups, folds):
    permutations = np.array(list(itertools.permutations(range(4))))
    pred = np.full_like(y, -1)
    for f in np.unique(folds):
        val = folds == f
        assert not np.isin(groups[val], groups[~val]).any()
        a = x[~val].reshape(-1, x.shape[-1])
        target = np.eye(4)[y[~val].ravel()]
        w = np.linalg.solve(a.T @ a + np.eye(a.shape[1]), a.T @ target)
        scores = x[val] @ w
        pred[val] = permutations[scores[:, np.arange(4), permutations].sum(2).argmax(1)]
    assert np.all(np.sort(pred) == np.arange(4))
    return np.take_along_axis(pred, y.argsort(1), axis=1)

def predict_quality(x, y, groups, folds):
    scores = np.full_like(y, np.nan)
    for f in np.unique(folds):
        val = folds == f
        train = ~np.isin(groups, groups[val])
        model = ExtraTreesRegressor(n_estimators=96, min_samples_leaf=2,
                                    max_features=.8, random_state=18169)
        model.fit(x[train].reshape(-1,x.shape[-1]), y[train].ravel())
        scores[val] = model.predict(x[val].reshape(-1,x.shape[-1])).reshape(y[val].shape)
    assert np.isfinite(scores).all()
    return scores

def benchmark(d):
    groups = d['groups']
    assert len(set(d['ids'])) == 169 and len(set(groups)) == 67
    result = {}
    both = []
    for n in (10,20):
        f = d['fold'+str(n)]
        assert len(set(f)) == n
        pred = predict_source(d['features'],d['identity'],groups,f)
        both.append(pred)
        errors = (pred != np.arange(4)).sum(1)
        result[str(n)] = dict(matrix=np.eye(4,dtype=int)[pred].sum(0).tolist(),
                              errors=np.bincount(errors,minlength=5).tolist())
    result['persistent_exclusive_swaps'] = {}
    for i,j in itertools.combinations(range(4),2):
        pair = np.arange(4)
        pair[i],pair[j] = j,i
        result['persistent_exclusive_swaps'][f'{i}-{j}'] = int((np.array(both)==pair).all(axis=(0,2)).sum())
    y = d['iou']
    assert np.allclose(y,d['target'],atol=1e-7)
    scores = predict_quality(d['quality'],d['target'],groups,d['quality_fold'])
    assert np.allclose(scores,d['expected'],atol=1e-8,rtol=0)
    trained = scores.argmax(1)
    hybrid = np.where(d['vlm']==d['rule'],d['vlm'],trained)
    for k,p in [('visual',d['vlm']),('rule',d['rule']),('trained',trained),('agreement_override',hybrid)]:
        chosen = y[np.arange(len(y)),p]
        loss = 100*(y.max(1)-chosen)
        result[k] = dict(best=int((loss==0).sum()),mean_iou_pct=float(100*chosen.mean()),
                         within_one=int((loss<=1).sum()),over_five=int((loss>5).sum()))
    for n,f in [(10,d['quality_fold']),(20,d['fold20'])]:
        estimates = predict_quality(d['x4'],d['t4'],groups,f)
        y4 = d['y4']
        assert np.all(np.diff(np.sort(y4,axis=1),axis=1)>0)
        ordered = np.take_along_axis(estimates,np.argsort(-y4,axis=1),axis=1)
        result[f'quality_order_{n}'] = dict(
            exact=int((np.diff(ordered,axis=1)<0).all(1).sum()),
            human_first=int((estimates.argmax(1)==y4.argmax(1)).sum()))
    return result

if __name__=='__main__':
    print(json.dumps(benchmark(np.load(sys.argv[1],allow_pickle=False)),indent=2))

