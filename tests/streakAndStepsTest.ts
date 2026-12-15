import assert from 'node:assert/strict';
import {
  computeAllHabitStreaks,
  getFlameTier,
} from '../src/utils/habitStreaks';
import {
  computeAchievements,
  computeUserLevel,
} from '../src/utils/achievements';
import {
  estimateStepsForOutdoor,
  estimateStepsFromSessions,
} from '../src/utils/gpsMath';
import { DailyHabits, UserProfile, WorkoutSessionLog } from '../src/types/health';

const profile: UserProfile = {
  id: 'test-user',
  name: 'Tester',
  email: 'test@example.com',
  age: 28,
  heightCm: 175,
  initialWeightKg: 75,
  targetWeightKg: 72,
  initialWaistCm: 84,
  goal: 'Mejorar resistencia y hábitos',
  level: 'Intermedio',
  location: 'Casa',
  calorieTargetMin: 1800,
  calorieTargetMax: 2200,
  waterTargetLiters: 2.5,
};

// 1. Test de rachas (incluyendo hoy pendiente vs ayer cumplido, y corte por día saltado)
const habits: Record<string, DailyHabits> = {
  '2026-12-10': { date: '2026-12-10', workoutDone: false, healthyEatingDone: true, waterLiters: 2.5, sleepHours: 7, kegelDone: false }, // 3 hábitos -> cuenta
  '2026-12-11': { date: '2026-12-11', workoutDone: true, healthyEatingDone: false, waterLiters: 1, sleepHours: 6, kegelDone: false },  // solo workout -> cuenta
  '2026-12-12': { date: '2026-12-12', workoutDone: true, healthyEatingDone: true, waterLiters: 2.6, sleepHours: 8, kegelDone: true },   // todo -> cuenta
  '2026-12-13': { date: '2026-12-13', workoutDone: true, healthyEatingDone: true, waterLiters: 2.5, sleepHours: 7.5, kegelDone: false },
};

// Caso A: Hoy es 2026-12-14 y aún no entrena -> racha debe mantenerse en 4 días (10..13)
const streaksPendingToday = computeAllHabitStreaks(habits, profile, '2026-12-14');
assert.equal(streaksPendingToday.overall.days, 4, 'Racha general pendiente hoy debe ser 4');
assert.equal(streaksPendingToday.overall.completedToday, false);
assert.equal(streaksPendingToday.workout.days, 3, 'Racha de workout (11..13) debe ser 3');
assert.equal(getFlameTier(streaksPendingToday.overall.days).id, 'orange');

// Caso B: Completa workout hoy (2026-12-14) -> sube a 5 días
habits['2026-12-14'] = {
  date: '2026-12-14',
  workoutDone: true,
  healthyEatingDone: false,
  waterLiters: 1.5,
  sleepHours: 6.5,
  kegelDone: false,
};
const streaksDoneToday = computeAllHabitStreaks(habits, profile, '2026-12-14');
assert.equal(streaksDoneToday.overall.days, 5, 'Racha general al entrenar hoy debe subir a 5');
assert.equal(streaksDoneToday.overall.completedToday, true);
assert.equal(streaksDoneToday.workout.days, 4, 'Racha de workout debe subir a 4');

// Caso C: Si saltó el día 13, la racha al día 14 sin completar hoy es 0
const brokenHabits = { ...habits };
delete brokenHabits['2026-12-13'];
delete brokenHabits['2026-12-14'];
const brokenStreaks = computeAllHabitStreaks(brokenHabits, profile, '2026-12-14');
assert.equal(brokenStreaks.overall.days, 0, 'Sin actividad ayer ni hoy la racha debe ser 0');

// 2. Test de logros y XP de Perfil
const sessions: WorkoutSessionLog[] = [
  {
    id: 'run-1',
    routineId: 'outdoor-run',
    routineTitle: 'Carrera al aire libre',
    durationSec: 1800, // 30 min
    caloriesBurned: 360,
    completedAt: '2026-12-14T18:00:00.000Z',
    isOutdoor: true,
    activityType: 'Carrera al aire libre',
    distanceMiles: 3.2, // > 5K (3.1 mi)
  },
  {
    id: 'walk-1',
    routineId: 'outdoor-walk',
    routineTitle: 'Caminata al aire libre',
    durationSec: 1800, // 30 min
    caloriesBurned: 160,
    completedAt: '2026-12-14T12:00:00.000Z',
    isOutdoor: true,
    activityType: 'Caminata al aire libre',
    distanceMiles: 1.5,
  },
  {
    id: 'sq-1',
    routineId: 'squat-camera',
    routineTitle: 'Sentadillas con Cámara',
    durationSec: 600,
    caloriesBurned: 65,
    completedAt: '2026-12-14T10:00:00.000Z',
    isOutdoor: false,
  },
];

const achievements = computeAchievements({
  currentStreak: streaksDoneToday.overall.days,
  sessions,
  habitsByDate: habits,
  measurements: [{ date: '2026-12-14' }],
  meals: [],
});
const unlockedIds = achievements.filter((a) => a.unlockedAt).map((a) => a.id);
assert.ok(unlockedIds.includes('streak_3'), 'Debe desbloquear racha de 3 días');
assert.ok(unlockedIds.includes('run_5k'), 'Debe desbloquear Primera 5K');
assert.ok(unlockedIds.includes('weight_logged'), 'Debe desbloquear Primera medida');

const levelInfo = computeUserLevel(achievements);
assert.ok(levelInfo.totalXp > 0, 'XP debe ser mayor a 0 con logros desbloqueados');
assert.ok(levelInfo.level >= 1, 'Nivel debe ser válido');

// 3. Test de pasos reales al caminar vs correr
const walkSteps1Mile = estimateStepsForOutdoor('Caminata al aire libre', 1609.344, 1150, 175);
const runSteps1Mile = estimateStepsForOutdoor('Carrera al aire libre', 1609.344, 575, 175);
assert.ok(
  walkSteps1Mile > runSteps1Mile,
  `Caminar 1 milla (${walkSteps1Mile}) debe requerir más pasos que correr 1 milla (${runSteps1Mile})`
);
assert.equal(estimateStepsForOutdoor('Carrera al aire libre', 0, 300, 175), 0, '0 metros = 0 pasos');

const totalSessionSteps = estimateStepsFromSessions(sessions, 175);
assert.ok(totalSessionSteps > 5000, `Pasos totales esperados > 5000, obtenido ${totalSessionSteps}`);

console.log('ALL TESTS PASSED:', {
  streakOverall: streaksDoneToday.overall.days,
  streakWorkout: streaksDoneToday.workout.days,
  unlockedCount: unlockedIds.length,
  level: levelInfo.level,
  totalXp: levelInfo.totalXp,
  walkSteps1Mile,
  runSteps1Mile,
  totalSessionSteps,
});
