/**
 * DS Pocket — Curriculum Registry & Legacy ID Mapping
 * Combines all 7 learning phases (16 modules) in order.
 */
(function (global) {
  const DS_CURRICULUM = {
    phases: []
  };

  // Map old v1/v2 module IDs to new lesson IDs so existing user progress is preserved
  const LEGACY_ID_MAP = {
    'eda-dist': 'm04-l1',
    'eda-stats': 'm05-l1',
    'eda-outlier': 'm04-l2',
    'eda-correlation': 'm06-l2',
    'prep-missing': 'm07-l1',
    'prep-scaling': 'm07-l2',
    'prep-encoding': 'm07-l1',
    'prep-split': 'm07-l2',
    'reg-linear': 'm09-l1',
    'reg-tradeoff': 'm11-l2',
    'reg-eval': 'm11-l1',
    'clf-logistic': 'm10-l1',
    'clf-tree': 'm10-l2',
    'clf-eval': 'm11-l1',
    'ens-forest': 'm14-l1',
    'ens-boosting': 'm14-l2',
    'unsup-kmeans': 'm12-l1',
    'dl-perceptron': 'm15-l2',
    'dl-mlp': 'm15-l2',
    'dl-backprop': 'm15-l2'
  };

  DS_CURRICULUM.registerPhase = function (phaseObj) {
    DS_CURRICULUM.phases.push(phaseObj);
    DS_CURRICULUM.phases.sort((a, b) => a.number - b.number);
  };

  global.DS_CURRICULUM = DS_CURRICULUM;
  global.LEGACY_ID_MAP = LEGACY_ID_MAP;
})(window);
