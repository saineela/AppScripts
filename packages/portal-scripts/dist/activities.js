/**
 * Mini-activities — the "interactive every lesson" layer.
 *
 * Research pattern: inquiry learning + experiential learning with debriefs.
 * Every read lesson embeds a small manipulable task (order, match, classify,
 * spot) that students act on BEFORE reading the debrief. Pure grading
 * functions live here; the LessonActivity component handles interaction.
 */
export function gradeOrder(correctOrder, studentOrder) {
    const inPlace = correctOrder.reduce((n, step, i) => n + (studentOrder[i] === step ? 1 : 0), 0);
    return {
        correct: correctOrder.map((step, i) => studentOrder[i] === step),
        inPlace,
        total: correctOrder.length,
        perfect: inPlace === correctOrder.length,
    };
}
/** Deterministic shuffle so SSR and client render the same scrambled order */
export function scramble(items, seed) {
    const arr = [...items];
    let s = (seed % 2147483647) + 1;
    for (let i = arr.length - 1; i > 0; i--) {
        s = (s * 16807) % 2147483647;
        const j = s % (i + 1);
        const a = arr[i];
        const b = arr[j];
        arr[i] = b;
        arr[j] = a;
    }
    // Guarantee the scramble is not accidentally the correct order
    const isIdentity = arr.every((v, i) => v === items[i]);
    if (isIdentity && arr.length > 1) {
        const a = arr[0];
        arr[0] = arr[1];
        arr[1] = a;
    }
    return arr;
}
/** Small deterministic string hash — seeds scrambles from activity ids */
export function seedFromId(id) {
    let h = 7;
    for (let i = 0; i < id.length; i++)
        h = (h * 31 + id.charCodeAt(i)) % 2147483647;
    return h;
}
/**
 * studentPairs maps the LEFT item to the right item the student attached.
 * Grading is per-left-item: unpaired or wrong pairs count as incorrect but
 * never punish other items (no cascade).
 */
export function gradeMatch(activity, studentPairs) {
    const correct = activity.left.map((l, i) => studentPairs[l] === activity.right[i]);
    const inPlace = correct.filter(Boolean).length;
    return { correct, inPlace, total: activity.left.length, perfect: inPlace === activity.left.length };
}
export function gradeClassify(activity, studentSort) {
    const correct = activity.items.map((it) => studentSort[it.text] === it.bucket);
    const inPlace = correct.filter(Boolean).length;
    return { correct, inPlace, total: activity.items.length, perfect: inPlace === activity.items.length };
}
export function gradeSpot(activity, answers) {
    const correct = activity.statements.map((s, i) => answers[i] === s.truth);
    const inPlace = correct.filter(Boolean).length;
    return { correct, inPlace, total: activity.statements.length, perfect: inPlace === activity.statements.length };
}
/** XP detail for a completed activity (deduped per activity id) */
export function activityXpDetail(id) {
    return `activity:${id}`;
}
