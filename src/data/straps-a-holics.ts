export type CurriculumMove = {
  name: string;
  description: string;
  details?: string;
};

export type CurriculumGrade = {
  gradeNumber: number;
  name: string;
  description: string;
  moves: CurriculumMove[];
};

/**
 * Circus Foundations — from circus_grading_standards_5.pdf
 */
export const strapsAHolicsCurriculum: CurriculumGrade[] = [
  {
    gradeNumber: 101,
    name: "Grade 101 \u2014 Conditioning",
    description: "Scapular control, hip flexion, and straddle strength. Entry point for all students.",
    moves: [
      {
        name: "Shoulder raises (scapular depression)",
        description: "Prerequisite: None. First move taught. Entry point for all students.",
        details: `GRADING SCALE
A — Mastered: Safe to progress to the next skill.
B — Proficient: Solid foundation. Minor refinements before progression.
C — Developing: Technique forming. Continue drilling before progression.
D — Emerging: Early stage. Regress to progression ladder. Bent elbows cap here on apparatus moves.
F — Not demonstrated: Return to prerequisites.

VIDEO SUBMISSION REQUIREMENTS
• Full body visible from entry through exit — no partial clips.
• Single continuous take — no editing between attempts.
• Minimum 720p. Natural or studio lighting preferred.
• For holds: side-on angle, camera at mid-body.
• For transitions: side-on angle captures rotation most clearly.
• One submission per move per grading period.

THOMAS NOTE: All Thomas variations use one-hand-on-both-straps grip. The free arm extends away from the body.

UNIVERSAL ELBOW RULE: Bent elbows cap the grade at D on every hold and transition (not conditioning moves).

Prerequisite: None. First move taught. Entry point for all students.

TARGET POSITION
From a relaxed dead hang on both straps, depress the scapulae — draw the shoulder blades down and away from the ears — to lift the body slightly without bending the elbows. Hold the depressed position for 1–2 seconds, then allow the shoulders to rise back to passive hang. Arms remain dead straight throughout. This is the foundational movement pattern for every skill in this curriculum.

KEY TECHNICAL CUES
• Think: shoulders away from ears, not arms pulling down.
• Arms stay completely straight — this is pure scapular movement.
• At the top of the depress, the body should rise visibly without any elbow bend.
• The release back to passive hang is slow and controlled — not a drop.
• This is the movement that makes every other skill safe. Never skip it.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Ground Stand tall. Reach arms overhead against a wall or doorframe. Practice depressing the shoulder blades — feel the lats engage and the shoulders drop away from ears. No apparatus needed.
1 — Low hang Set straps low enough to keep feet on the ground. Hang with partial bodyweight and practice the depress-and-release with feet assisting.
2 — Full hang Full bodyweight dead hang. Single shoulder depress and hold for 2 seconds, controlled return. One rep.
3 — Reps Full hang. 5 controlled reps. 2-second hold at the bottom of each depression. Slow controlled release between reps.
4 — Endurance 10 reps with consistent scapular position throughout. No passive collapsing between reps — maintain light engagement even in the 'rest' position.

GRADING CRITERIA
A — Full control
10 reps. Clean scapular depression visible on each rep. 2-second hold. Controlled return. Arms dead straight. No shoulder elevation between reps.

B — Good control
7–9 reps. Good depression visible. 1-second hold. Mostly controlled return. Arms straight.

C — Developing
5–6 reps. Depression present but shallow. Some arm bend or shoulder creep between reps.

D — Emerging
3–4 reps. Movement present but inconsistent. Significant compensations.

F — Not demonstrated
Fewer than 3 reps or no visible scapular movement — hanging passively throughout.`,
      },
      {
        name: "Knee-ups",
        description: "Prerequisite: Shoulder raises \u2014 5 controlled reps.",
        details: `Prerequisite: Shoulder raises — 5 controlled reps.

TARGET POSITION
From an active two-strap hang (scapulae depressed), drive both knees upward toward the chest simultaneously. Lower legs hang relaxed below the knee. Pure hip flexion — no swing, no body rock, no momentum. Lower with control on every rep. Arms remain straight throughout.

KEY TECHNICAL CUES
• Scapulae stay depressed — do not let shoulders creep up as knees rise.
• Drive both knees up together — not one at a time.
• No swinging — the body stays vertical except for the knee drive.
• 2-second controlled lower on every rep.
• If the body starts swinging, stop the set and reset.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Ground Lie on back. Draw both knees to chest simultaneously. Hold 2 seconds. Lower slowly. Teaches the hip flexion pattern without any hanging demand.
1 — Low hang Straps set low, feet lightly touching the ground. Practice knee drive with partial bodyweight assistance.
2 — Full hang Full hang. Single knee-up to chest height. Lower slowly. Focus on scapular position throughout.
3 — Reps 5 controlled reps. Knees reach chest height. No swing. Scapulae depressed throughout.
4 — Target 8 reps. No swing at any point. 2-second controlled lower on every rep.

GRADING CRITERIA
A — Full control
8+ reps. Zero swing. Scapulae depressed throughout. Knees reach chest height. 2-second controlled lower. Arms straight.

B — Good control
6–7 reps. Minimal swing. Knees reach chest height. Lower controlled. Scapulae mostly depressed.

C — Developing
4–5 reps. Some momentum. Knees reach hip height. Mostly controlled lower.

D — Emerging
2–3 reps. Noticeable swing. Knees do not reach hip height.

F — Not demonstrated
Fewer than 2 reps or reps completed entirely by momentum.`,
      },
      {
        name: "Leg-ups (straight leg raises)",
        description: "Prerequisite: Knee-ups \u2014 6 controlled reps.",
        details: `Prerequisite: Knee-ups — 6 controlled reps.

TARGET POSITION
From an active two-strap hang, raise both straight legs to 90° (horizontal) or above. Knees fully extended throughout. Feet pointed. Lower slowly — the eccentric is graded as heavily as the raise. Arms straight throughout.

KEY TECHNICAL CUES
• Knees must stay locked — a soft knee is a fault at every grade above C.
• Feet pointed from the moment the legs begin to rise.
• Scapulae depressed — no collapsing into the shoulders as legs rise.
• The lower is where the strength is built. Do not drop.
• Stop the set immediately if momentum replaces control.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Ground Lie on back, arms flat. Raise both straight legs to 90° and lower slowly. 5 reps. This is the exact movement pattern, just horizontal.
1 — Low hang Straps low, feet touching ground lightly. Practice the leg raise with partial bodyweight support.
2 — 45 degrees Full hang. Raise straight legs to 45° and lower slowly. Focus on keeping knees locked and feet pointed.
3 — 70 degrees Full hang. Raise to 70–89°. 3 controlled reps. Slow lower.
4 — 90 degrees Full hang. Raise to 90°+ with straight legs, pointed feet. 5 reps with 3-second lower.

GRADING CRITERIA
A — Full control
5+ reps to 90°+. Legs completely straight. Feet pointed throughout. 3-second controlled lower. Zero swing. Scapulae depressed.

B — Good control
4–5 reps reaching 90°. Slight knee softness permissible at fatigue only. Controlled lower. Minimal swing.

C — Developing
3–4 reps reaching 70–89°. Moderate knee bend tolerated. Some momentum. Mostly controlled lower.

D — Emerging
2–3 reps below 70°. Bent knees. Uncontrolled lower.

F — Not demonstrated
Unable to raise legs above 45° with straight knees, or swings throughout.`,
      },
      {
        name: "Straddle leg-ups \u2014 one foot to strap",
        description: "Prerequisite: Leg-ups \u2014 3 reps at 90\u00b0.",
        details: `Prerequisite: Leg-ups — 3 reps at 90°.

TARGET POSITION
From an active two-strap hang, raise one straight leg outward and upward to make light contact with the same-side strap. The opposite leg opens in the opposite direction as a counterbalance, creating a straddle shape. The foot touch is a positional target — not a hook or a wrap. Arms straight throughout.

KEY TECHNICAL CUES
• The foot touch is a tap, not a hook — do not grip the strap with the foot.
• Both legs move simultaneously into the straddle — not one then the other.
• Scapulae depressed throughout — the straddle does not change this requirement.
• Lower both legs together with control — do not let one drop before the other.
• This builds the hip flexor strength and spatial awareness for full straddle raises.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Ground Stand beside a wall or strap at hip height. Raise one straight leg to the side to touch it with the foot. Practice the hip abduction and spatial awareness.
1 — Seated Sit on the floor in a straddle position. Lift both legs slightly and hold. Builds the active straddle position awareness.
2 — Low hang Straps low, feet lightly grounded. Raise one leg outward toward the strap. Other leg opens opposite. Foot taps strap, returns. Repeat other side.
3 — Full hang Full hang. One leg raises to tap the strap, opposite leg opens as counterbalance. Single rep each side. Controlled lower.
4 — Alternating Full hang. 3 alternating reps each side. Controlled open and lower. No swing.

GRADING CRITERIA
A — Full control
4 reps each side. Foot makes clean contact with strap. Both legs straight. Simultaneous open and lower. No swing. Scapulae depressed.

B — Good control
3 reps each side. Foot reaches strap or comes within 5cm. Legs mostly straight. Controlled lower.

C — Developing
2 reps each side. Foot does not reach strap but meaningful straddle height achieved. Some knee bend.

D — Emerging
Straddle open attempted but foot far from strap and minimal height achieved.

F — Not demonstrated
Unable to open into a meaningful straddle from a hang.`,
      },
      {
        name: "Straddle leg-ups (full)",
        description: "Prerequisite: Straddle leg-ups \u2014 one foot to strap, 3 reps each side.",
        details: `Prerequisite: Straddle leg-ups — one foot to strap, 3 reps each side.

TARGET POSITION
From an active two-strap hang, raise both straight legs simultaneously into a wide straddle (V-shape) to horizontal or above. Both legs move at the same time. Feet pointed. No swing. Lower both legs with control. Arms straight throughout.

KEY TECHNICAL CUES
• Both legs rise and lower together — no staggering.
• The wider the straddle the harder the adductor control on the way down — train this.
• Scapulae depressed throughout — straddle raise does not change this.
• Feet pointed from the moment the legs begin to rise.
• Do not let the legs drop — the lower is graded as heavily as the raise.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Floor Seated straddle on the floor. Lean back onto hands and lift both legs slightly off the ground in the straddle shape. Builds active straddle hold.
1 — Low hang Straps low, feet touching ground. Open legs to straddle position with assistance from floor contact.
2 — 45-degree raise Full hang. Raise legs to straddle at 45°. Both legs straight. Hold 2 seconds. Lower with control.
3 — 90-degree raise Full hang. Straddle legs raised to horizontal (90°). Feet pointed. Controlled lower.
4 — Wide straddle Full hang. Straddle 120°+ at 90° or above. 5 reps with controlled lower.

GRADING CRITERIA
A — Full control
5+ reps. Straddle 120°+ at 90° height or above. Legs straight. Feet pointed. Controlled lower. No swing.

B — Good control
4 reps. Straddle 90–120°. Reaches horizontal. Mostly straight legs. Controlled lower.

C — Developing
3 reps. Straddle below 90°. Above 45°. Some knee bend. Moderate control.

D — Emerging
2 reps. Narrow straddle or below 45°. Momentum used.

F — Not demonstrated
Unable to raise straddled legs above 30°, or no control.`,
      },
    ],
  },
  {
    gradeNumber: 201,
    name: "Grade 201 \u2014 Foundations & Inversions",
    description: "Skin the Cat, two-arm inversion, and Thomas family (one-hand-on-both-straps grip).",
    moves: [
      {
        name: "Skin the Cat",
        description: "Prerequisite: Leg-ups \u2014 3 reps at 90\u00b0.",
        details: `Prerequisite: Leg-ups — 3 reps at 90°.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
From an active two-strap hang: tuck knees to chest, pass legs through the arms and straps, continue rotating until the body hangs in German hang — arms behind the body, shoulders fully open. Reverse the movement to return to start. Both directions are one complete repetition. Arms straight throughout.

KEY TECHNICAL CUES
• Tight tuck — knees pressed to chest keeps the rotation compact and safe.
• Active shoulders throughout — never go passive at any point in the rotation.
• German hang: allow the shoulders to open fully. This is the required stretch — not an obstacle.
• The return is as controlled as the forward rotation. Do not throw yourself back.
• This is the prerequisite for every inversion skill. Own it before moving on.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Ground Lie on back. Tuck knees to chest and rock gently onto shoulders. Feel the rounded back and tight tuck. Teaches the body shape before any rotation.
1 — Low strap Straps at chest height, feet on ground. Practice the tuck-through slowly with feet assisting the rotation. Learn to control the shoulder opening without bodyweight.
2 — Tuck through Full hang. Tuck knees and pass through to inverted tuck. Stop. Return the same way. Do not continue to German hang yet.
3 — To German hang Full hang. Complete rotation to German hang. Hold the open shoulder position for 2 seconds. Return controlled.
4 — Full clean rep Full hang. Complete rotation to German hang, 2-second hold, controlled return. 3 consecutive reps.

GRADING CRITERIA
A — Full movement
Complete rotation to German hang and back. Active shoulders throughout. German hang held 2+ seconds. Tight tuck going through. Arms straight. Controlled both directions.

B — Good movement
Full rotation. German hang reached. Minimal passive collapse. Controlled return. Arms straight.

C — Developing
Full rotation but German hang not held. Some shoulder passivity. Return may be assisted. Arms straight on at least one direction.

D — Emerging
Rotation attempted. German hang not reached or arms bend significantly. Return requires spot.

F — Not demonstrated
Unable to pass legs through, or bails without control.`,
      },
      {
        name: "Two-arm supported inversion",
        description: "Prerequisite: Skin the Cat \u2014 full rotation, both directions, 3 reps.",
        details: `Prerequisite: Skin the Cat — full rotation, both directions, 3 reps.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
Both hands grip both straps (standard two-hand grip). Cast or kick up to fully inverted. Hips directly above shoulders. Arms straight and active — no passive hanging, no elbow bend. Legs together and extended. Head neutral between arms. This is the gateway position for all supported skill progressions.

KEY TECHNICAL CUES
• Arms dead straight — the most important point in this position.
• Scapulae depressed — shoulders away from ears even upside down.
• Active lat engagement stabilises the hold.
• Hollow body tension — no arch in the lower back.
• Head neutral — ears between biceps, eyes to the floor.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Floor Stand and reach both arms overhead. Depress shoulders, brace core, squeeze legs together. Hold for 10 seconds. Find the full body tension of the inverted position before going upside down.
1 — Wall assist Kick up to handstand against a wall, using the wall for balance only. Feel the straight-arm inversion shape with safety.
2 — Low strap tuck Straps low enough that hips can be above shoulders with knees tucked and feet near the ground for bail-out. Tuck invert hold — 3 seconds.
3 — Tuck invert Full height straps. Tuck invert — knees to chest. Hold 5 seconds. Arms straight. Controlled exit.
4 — Full inversion Full height straps. Straight-leg inversion. Legs together and pointed. Arms straight. Hold 5 seconds. Controlled entry and exit.

GRADING CRITERIA
A — Full hold
5+ seconds. Controlled entry. Hips stacked over shoulders. Legs extended and pointed. Arms dead straight. Scapulae depressed. Controlled exit.

B — Good hold
3–4 seconds. Hips mostly stacked. Slight leg separation. Arms straight. Controlled entry and exit.

C — Developing
2–3 seconds. Hips slightly short of vertical. Bent knees permissible. Arms straight — any elbow bend caps at D.

D — Emerging
Inversion reached but hold under 2 seconds, entry/exit uncontrolled, OR elbows bend at any point.

F — Not demonstrated
Unable to achieve inversion or falls out immediately.`,
      },
      {
        name: "Thomas (one-arm grip, two straps)",
        description: "Prerequisite: Two-arm inversion \u2014 5 seconds consistent. Single-arm hang with hollow body \u2014 15 seconds.",
        details: `Prerequisite: Two-arm inversion — 5 seconds consistent. Single-arm hang with hollow body — 15 seconds.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
One hand grips both straps simultaneously. The free arm extends away from the body for balance and line. Invert to fully upside down. Hips directly above the working shoulder. Legs together and pointed. No contact between the free arm and the straps. Working arm dead straight — this is the defining standard of Thomas. All Thomas variations use this one-hand-on-both-straps grip.

KEY TECHNICAL CUES
• Both straps in one hand — this is what makes it Thomas. Not one strap.
• Working arm dead straight. Any elbow bend is an immediate cap to D.
• Working shoulder depressed and actively pressing — not hanging passively.
• Free arm extends cleanly — lines up with the body.
• Core works harder than in two-arm inversion — the demand is significantly higher.
• Wrist: ensure no hyperextension on the gripping hand.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Floor Stand with both arms raised overhead. Transfer both to one hand (hold a towel or band). Feel the single shoulder overhead position with no load.
1 — Two-arm to one Perform two-arm inversion. Once inverted, bring both straps into one hand for 1–2 seconds. Return to two-hand grip. Exit controlled.
2 — One-hand entry Grip both straps in one hand from the start. Kick up with one-hand grip. Hold tuck invert for 2 seconds. Exit.
3 — Straight leg hold One-hand grip. Full straight-leg inversion. Free arm extended. Hold 2 seconds. Controlled exit.
4 — Full Thomas One-hand grip. Full straight-leg inversion. Free arm cleanly extended. Hold 4+ seconds. Entry and exit both controlled on one-hand grip.

GRADING CRITERIA
A — Full hold
4+ seconds. Controlled entry on one-hand grip. Hips over shoulder. Free arm extended and still. Legs together and pointed. Working arm dead straight. Controlled exit.

B — Good hold
2–3 seconds. Hips mostly stacked. Free arm active. Legs mostly together. Working arm straight.

C — Developing
1–2 seconds. One-hand grip achieved. Some hip offset. Free arm may drift. Arm straight — any bend caps at D.

D — Emerging
One-hand grip achieved briefly, OR arms bend at any point, OR requires free arm contact with strap.

F — Not demonstrated
Unable to hold one-hand-on-both-straps inversion.`,
      },
      {
        name: "Reverse Thomas (one-arm grip, two straps)",
        description: "Prerequisite: Thomas \u2014 2 seconds consistent.",
        details: `Prerequisite: Thomas — 2 seconds consistent.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
Same one-hand-on-both-straps grip as Thomas, but pronated — palm faces away from the body rather than toward it. Body inverts as in Thomas. The reversed grip changes shoulder mechanics and the body's facing direction relative to the apparatus. Working arm dead straight. Same line standards as Thomas apply.

KEY TECHNICAL CUES
• Pronated grip — palm faces away. This single change is what makes it Reverse Thomas.
• Shoulder mechanics differ from Thomas — grip strength demand is higher.
• Working arm dead straight. Any elbow bend caps at D.
• Active shoulder depression still required — the grip change does not reduce this.
• Free arm extends cleanly as in standard Thomas.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Ground grip Stand with one arm raised overhead in a pronated grip (palm away). Practice shoulder depression in this position. Feel the difference from Thomas grip.
1 — Two-arm reversed Perform two-arm inversion with reversed grip on both hands. Build the shoulder position awareness before adding one-hand demand.
2 — Tuck reversed One-hand pronated grip. Tuck invert. Hold 2 seconds. Exit controlled.
3 — Straight leg One-hand pronated grip. Full straight-leg inversion. Hold 2 seconds.
4 — Full Reverse Thomas One-hand pronated grip. Full straight-leg inversion. Free arm extended. Hold 3+ seconds. Entry and exit controlled.

GRADING CRITERIA
A — Full hold
3+ seconds. Clean pronated grip. Hips stacked. Legs extended and pointed. Working arm dead straight. Controlled entry and exit.

B — Good hold
2 seconds. Good pronated grip. Hips mostly stacked. Legs mostly extended. Arm straight.

C — Developing
1–2 seconds. Pronated grip held. Bent knees or slight hip offset. Arm straight — bend caps at D.

D — Emerging
Inverted in pronated grip briefly, OR arm bends, OR cannot maintain grip position.

F — Not demonstrated
Cannot maintain pronated one-hand grip in inversion.`,
      },
    ],
  },
  {
    gradeNumber: 301,
    name: "Grade 301 \u2014 Holds, Transitions & Levers",
    description: "Supported holds, Thomas transitions, backlever, and frontlever progressions.",
    moves: [
      {
        name: "Nutcracker (from two-arm inversion)",
        description: "Prerequisite: Two-arm inversion \u2014 5 seconds. Active straddle range: 90\u00b0+ assessed.",
        details: `Prerequisite: Two-arm inversion — 5 seconds. Active straddle range: 90°+ assessed.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
From a two-arm inversion, open the legs to a wide straddle. Each ankle or calf hooks one strap. Hips remain high throughout the open. Once hooks are secure, hands release. Legs extended and pointed in the final position. Body supported by strap-ankle contact and core tension.

KEY TECHNICAL CUES
• Open from inversion without dropping the hips — this is the primary grading point.
• Hip flexors and adductors control the straddle — do not flop open.
• Hooks found smoothly — no searching with the feet.
• Core stays tight throughout — no collapsing at the waist.
• Point the feet once hooked — legs should be long and extended.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Floor straddle Seated on the floor in a wide straddle. Lean back to find the inverted straddle body shape. Hold the position and feel where the straps would contact the legs.
1 — Low strap hook Straps low enough to hook ankles while still having some ground contact. Find the hook position slowly, one leg at a time.
2 — Tuck invert hook From a tuck invert, open knees wide and hook the inner thigh or calf on each strap. Legs do not need to be straight. Hold for 3 seconds.
3 — Straight leg hook From a straight-leg inversion, open to straddle and hook ankles. Legs extended. Hold with hands on straps for 3 seconds.
4 — Hands released Full nutcracker position with hands released. Hold 5 seconds. Controlled exit.

GRADING CRITERIA
A — Clean hold
Opens from inversion without losing height. Straddle 120°+. Hooks found smoothly. Legs extended and pointed. Hands released for 3+ seconds. Arms straight before release.

B — Good hold
Inversion maintained through the open. Straddle 90–120°. Minor hook adjustment. Legs mostly extended. Hands briefly released.

C — Developing
Hips drop slightly during open. Straddle below 90°. Hooks found with searching. Bent knees. Hands on straps throughout.

D — Emerging
Significant hip drop. Hooks insecure or found only with two-hand assistance. Arms bend — caps at D.

F — Not demonstrated
Unable to hook both straps, or collapses out of inversion.`,
      },
      {
        name: "Meathook (from two-arm inversion)",
        description: "Prerequisite: Two-arm inversion \u2014 5 seconds. Scapular stability demonstrated in conditioning.",
        details: `Prerequisite: Two-arm inversion — 5 seconds. Scapular stability demonstrated in conditioning.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
From a two-arm inversion, rotate 90°. Hook the axilla (armpit) of the working arm firmly around one strap. Strap sits high in the armpit — not at the elbow. Body finishes roughly horizontal. Lat of hooking arm actively engaged. Free arm extends for balance and line. Legs long and together.

KEY TECHNICAL CUES
• Strap high in the armpit — check placement on every first attempt with a student.
• Lat of the hooking arm must stay fired — going passive causes the body to drop.
• Core brace prevents hips from dropping below shoulder height.
• Legs engaged and long — bent knees are a fault.
• Skin abrasion risk on first attempts — warn students before entry.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Ground armpit Stand beside a low strap or bar at shoulder height. Hook the armpit around it and lean body weight in while feet remain on the ground. Find the lat engagement and correct axilla position.
1 — Supported rotation From a two-arm inversion with feet lightly on a mat or crash pad for balance, practice rotating 90° to find the armpit hook. Feet assist throughout.
2 — Assisted hold From two-arm inversion. Full rotation to meathook. Free hand holds the same strap below the hook for support. Hold 3 seconds.
3 — Hands free briefly Full meathook. Free arm releases for 1–2 seconds. Lat engaged. Controlled.
4 — Full meathook Full meathook from inversion. Free arm extended cleanly. Body horizontal. 3+ second hold. Controlled exit.

GRADING CRITERIA
A — Clean hold
Rotation smooth and controlled. Strap high in armpit. Body at horizontal. Legs extended together. Lat engaged — no passive sag. 3+ second hold. Arms straight before hook.

B — Good hold
Controlled rotation. Good strap placement. Body near horizontal (within 15°). Mostly extended legs. 2-second hold.

C — Developing
Rotation achieved. Strap may sit lower. Body within 20° of horizontal. Some knee bend. Free hand may assist.

D — Emerging
Meathook reached. Significant positional fault or strap placement incorrect. Arms bend — caps at D.

F — Not demonstrated
Unable to achieve and hold meathook position safely.`,
      },
      {
        name: "Flag / Side planche (from two-arm inversion)",
        description: "Prerequisite: Two-arm inversion \u2014 5 seconds. Meathook \u2014 2 seconds.",
        details: `Prerequisite: Two-arm inversion — 5 seconds. Meathook — 2 seconds.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
Both hands grip both straps above. Body horizontal and side-on — perpendicular to the line of the straps. Core and lat tension hold the position. Body forms one straight line head to toe. Arms dead straight. Viewed from the front, body appears as a horizontal plank suspended from vertical arms.

KEY TECHNICAL CUES
• Lat depression is the primary force — armpits pressing toward hips.
• Obliques stabilise the side-on position — both sides must fire.
• No hip drop — hips level with shoulders.
• Legs together and pointed — the line matters as much as the hold.
• Arms dead straight. Any elbow bend caps at D.
• Significantly harder than Meathook — do not rush here.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Floor plank Lie on the floor on one side in a straight plank position. Lift the top leg to join the bottom. Hold the full side plank shape. Teaches the body line of the flag position.
1 — Inclined flag Straps low enough that feet can touch the ground lightly. Find the side-on body position with foot assistance. Practice the lat and oblique activation.
2 — 45-degree flag Full hang. Body angled at 45° side-on. Hold 3 seconds. Arms straight. This reduces the lever arm dramatically.
3 — Near horizontal Full hang. Body at 15–30° from horizontal, side-on. Hold 2 seconds.
4 — Full flag Full hang. Body exactly horizontal, side-on. Arms dead straight. Hold 3+ seconds. Clean exit.

GRADING CRITERIA
A — Full hold
Body exactly horizontal. Head to toe in one straight line. No hip drop. Legs together and pointed. Arms dead straight. 3+ seconds. Clean exit.

B — Good hold
Body within 10° of horizontal. Minor hip drop. Legs mostly together. Arms straight. 2 seconds.

C — Developing
Body within 20–30° of horizontal. Hip drop or sag. 1–2 seconds. Arms straight — bend caps at D.

D — Emerging
Flag attempted. Body well below horizontal, OR arms bend at any point.

F — Not demonstrated
Unable to approach horizontal in side-on position.`,
      },
      {
        name: "Thomas to Nutcracker",
        description: "Prerequisite: Thomas \u2014 2 seconds. Active straddle 90\u00b0+. Nutcracker from two-arm \u2014 clean.",
        details: `Prerequisite: Thomas — 2 seconds. Active straddle 90°+. Nutcracker from two-arm — clean.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
From Thomas (one-hand-on-both-straps inversion), open the legs to a wide straddle. Each ankle or calf hooks one strap. The one-hand grip is maintained during the open until both hooks are secure. Hips remain high throughout. Legs extended and pointed once in position. Working arm dead straight throughout.

KEY TECHNICAL CUES
• Maintain the one-hand grip until both ankles are hooked — do not release early.
• Opening from Thomas requires greater core stability than from two-arm inversion.
• Hook finding must be clean — no searching with the feet.
• Hips must not drop during the open.
• Working arm dead straight. Any bend caps at D.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Two-arm nutcracker Complete the Nutcracker entry from a standard two-arm inversion until fully clean. The mechanics are identical — Thomas adds only the one-hand grip demand.
1 — Thomas tuck open From Thomas, open knees wide and find straps with inner thigh or calf (tuck version). One-hand grip maintained.
2 — Thomas straddle From Thomas, open straight legs to straddle. Find ankle hooks. One-hand grip held until hooks secure.
3 — Full transition From Thomas to full Nutcracker. Hooks secure. Hands released. Legs extended and pointed.

GRADING CRITERIA
A — Clean transition
Opens from Thomas without losing inversion. Straddle 120°+. Hooks found smoothly. One-hand grip maintained. Working arm dead straight throughout.

B — Good transition
Inversion maintained. Straddle 90–120°. Minor hook adjustment. One-hand grip held. Arm straight.

C — Developing
Hips drop slightly. Below 90°. Hooks found. Grip may transfer to two-hand before hooks secure. Arm straight — bend caps at D.

D — Emerging
Significant hip drop, reverts to two-hand during open, OR arm bends.

F — Not demonstrated
Unable to hook both straps from Thomas.`,
      },
      {
        name: "Thomas to Meathook",
        description: "Prerequisite: Thomas \u2014 2 seconds. Meathook from two-arm \u2014 3 seconds.",
        details: `Prerequisite: Thomas — 2 seconds. Meathook from two-arm — 3 seconds.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
From Thomas (one-hand-on-both-straps inversion), rotate the body 90°. The working arm hooks at the axilla around one strap. Body finishes horizontal. The rotation from a one-hand grip inversion adds demand not present in the supported Meathook entry. Working arm dead straight before the hook.

KEY TECHNICAL CUES
• The 90° rotation initiates while in Thomas — maintain height throughout the turn.
• Strap must sit high in the armpit — same standard as supported Meathook.
• Legs stay long and together through the full rotation.
• Do not rush the rotation — control the turn before finding the hook.
• Working arm dead straight right up until the hook is made. Any bend before hook caps at D.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Meathook from two-arm Complete the Meathook entry from a standard two-arm inversion until fully clean.
1 — Thomas then transfer From Thomas, bring free hand to second strap (two-hand), then rotate to Meathook. Build the rotation pattern before adding one-hand demand.
2 — Full rotation From Thomas. Full 90° rotation on one-hand grip to meathook entry. Controlled.
3 — Full transition From Thomas to Meathook. Clean hook. Body horizontal. 3-second hold.

GRADING CRITERIA
A — Clean transition
Rotation from Thomas smooth and controlled. Strap high in armpit. Body at horizontal. Legs extended. Working arm straight before hook. 3+ second hold.

B — Good transition
Controlled rotation. Good strap placement. Body near horizontal. 2-second hold. Arm straight before hook.

C — Developing
Rotation from Thomas achieved. Some instability. Body within 20° of horizontal. Arm straight — bend caps at D.

D — Emerging
Meathook reached from Thomas with significant fault, OR arm bends before hook.

F — Not demonstrated
Unable to transition from Thomas to Meathook safely.`,
      },
      {
        name: "Thomas to Backlever",
        description: "Prerequisite: Thomas \u2014 2 seconds consistent. Tuck backlever \u2014 3 seconds.",
        details: `Prerequisite: Thomas — 2 seconds consistent. Tuck backlever — 3 seconds.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
From Thomas (one-hand-on-both-straps inversion), initiate a controlled forward rotation. The body descends until horizontal — back faces the ceiling, chest faces the floor. One-hand grip maintained on both straps throughout. No free-fall at any point. Arms dead straight throughout the descent. Every degree of the rotation is governed.

KEY TECHNICAL CUES
• This is an eccentric lat and bicep control movement — the descent is the skill.
• Arms dead straight throughout the descent. Any bend caps at D.
• Shoulder protraction as body lowers — push slightly away from straps.
• Posterior chain fires hard — glutes and hamstrings keep the body level at arrival.
• One-hand grip must remain secure throughout — do not transfer to two hands mid-rotation.
• Begin with tuck knees before attempting straight-body descent.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Floor backlever Lie face down on the floor. Arms extended overhead. Lift the chest and thighs slightly off the floor — this is the backlever body shape. Find the posterior chain activation.
1 — Tuck descent From Thomas. Tuck knees. Lower slowly to tuck backlever with a spotter at the hips. Arms straight. Spotter controls speed.
2 — Slow tuck descent From Thomas, tuck descent unassisted. Arrive at tuck backlever. Control the rotation.
3 — Straddle descent From Thomas, legs in straddle. Descend to straddle backlever. Controlled throughout.
4 — Full straight descent From Thomas. Straight legs. Full controlled descent to horizontal backlever. Arms straight. No spotter.

GRADING CRITERIA
A — Full controlled descent
Rotation from Thomas to horizontal entirely controlled. No acceleration. Arrives exactly horizontal. Arms dead straight throughout. One-hand grip maintained. No spotter.

B — Good control
Mostly controlled. Minor speed increase in last 20°. Arrives within 10° of horizontal. Arms straight. One-hand grip.

C — Developing
Top half controlled. Some speed increase lower half. Arrives near horizontal. Arms straight — bend caps at D.

D — Emerging
Rotation achieved but uncontrolled, spotter needed, OR arms bend.

F — Not demonstrated
Free-fall descent or rotation incomplete.`,
      },
      {
        name: "Backlever",
        description: "Prerequisite: Thomas to Backlever transition completed. Tuck backlever \u2014 5 seconds.",
        details: `Prerequisite: Thomas to Backlever transition completed. Tuck backlever — 5 seconds.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
Body perfectly horizontal. Back faces the ceiling, chest faces the floor. Arms extended overhead on straps. Legs together and pointed. Body forms one straight line from wrists to toes. Head neutral. Arms dead straight — this is a non-negotiable standard at every grade.

KEY TECHNICAL CUES
• Arms dead straight. Bent elbows cap at D — no exceptions.
• No hip sag — glutes and posterior chain must be actively engaged.
• No pike — abs brace without pulling hips forward.
• Tuck → froggy → straddle → legs together. Do not skip stages.
• Straight-arm backlever is dramatically harder than bent-arm. Take time.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Floor backlever Lie face down, arms extended overhead. Lift chest and thighs off the floor simultaneously. Hold 5 seconds. This is the exact muscle activation pattern of backlever — just on the ground.
1 — Tuck backlever On apparatus. Back to ceiling, arms overhead, knees tucked to chest. Hold 3–5 seconds. Arms straight. This is the first apparatus step.
2 — Froggy backlever Back to ceiling, arms overhead. Knees out wide, soles of feet together (frog position). Reduces lever further than straddle. Hold 3–5 seconds. Arms straight.
3 — Straddle backlever Back to ceiling, arms overhead. Legs open in straddle. Hold 3–5 seconds. Arms straight.
4 — Full backlever Back to ceiling, arms overhead. Legs together and pointed. One straight line. Arms dead straight. Hold 5+ seconds.

GRADING CRITERIA
A — Full hold
5+ seconds. Body perfectly horizontal — no hip sag or pike. Legs together and pointed. Arms dead straight. Head neutral. Controlled entry and exit.

B — Good hold
3–4 seconds. Body within 10° of horizontal. Minor hip sag. Arms straight. Legs mostly together.

C — Developing
2–3 seconds. Body within 20°. Straddle or froggy legs permissible. Arms straight — bend caps at D.

D — Emerging
Tuck or froggy position held 3+ seconds at horizontal, OR arms bend at any point in any position.

F — Not demonstrated
Unable to hold any backlever variation at horizontal, or collapses immediately.`,
      },
      {
        name: "Backlever \u2014 side entry",
        description: "Prerequisite: Backlever \u2014 3 seconds consistent.",
        details: `Prerequisite: Backlever — 3 seconds consistent.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
From a hang, rotate the torso laterally — one shoulder leads downward. Continue the rotation until both shoulders arrive at horizontal simultaneously. Finish in full backlever (back to ceiling). Arms dead straight throughout. Entry path is rotational rather than a forward flip.

KEY TECHNICAL CUES
• Arms dead straight throughout the rotation. Any bend caps at D.
• Obliques control the lateral rotation — not a sideways collapse.
• Both lats engage as the body approaches horizontal — do not arrive passively.
• Legs stay together and long through the full rotation.
• Both shoulders arrive at horizontal at the same moment — uneven arrival is the primary fault.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Floor lateral roll Lie on your side in a straight body position. Roll slowly onto your back with arms raised overhead. Feel the lateral rotation pattern.
1 — Lateral tilt 30° From a hang, tilt laterally 30° with one shoulder leading. Return. Arms straight. Build the rotational awareness.
2 — Lateral tilt 45° From a hang, tilt 45° laterally. Hold 2 seconds. Return. Arms straight.
3 — Lateral to 70° From a hang, lateral rotation to 70°. Lats engage actively. Return.
4 — Full side entry Full lateral rotation to backlever. Both shoulders arrive together. Backlever held 3+ seconds.

GRADING CRITERIA
A — Fluid entry
Lateral rotation deliberate and controlled throughout. Both shoulders arrive horizontal simultaneously. Full backlever immediately. Arms dead straight. 3+ second hold.

B — Good entry
Controlled rotation. Minor shoulder stagger. Good backlever within 1–2 seconds. Arms straight.

C — Developing
Rotation controlled but shoulders uneven. Correction needed before hold. Backlever achieved. Arms straight — bend caps at D.

D — Emerging
Lateral rotation attempted but uneven or backlever barely achieved, OR arms bend.

F — Not demonstrated
Rotation collapses to forward entry, or backlever not achieved.`,
      },
      {
        name: "Frontlever",
        description: "Prerequisite: Backlever \u2014 5 seconds consistent. Lat depression strong in conditioning.",
        details: `Prerequisite: Backlever — 5 seconds consistent. Lat depression strong in conditioning.

HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit.

TARGET POSITION
Body horizontal. Chest faces the floor, back faces the ceiling — mirror opposite of backlever. Arms extended overhead on straps. Legs together and pointed. Zero hip pike. Arms dead straight. This is considerably harder than backlever and should be introduced only when backlever is truly clean.

KEY TECHNICAL CUES
• Arms dead straight. Bent elbows cap at D — same rule as every other hold.
• Lat depression is the primary mover — armpits pressing toward hips.
• Glutes and abs must fire simultaneously to maintain the body line.
• Tuck → froggy → straddle → legs together. Identical progression to backlever.
• Many students will spend months in tuck frontlever. This is normal and correct.

PROGRESSION LADDER — GROUND TO APPARATUS
0 — Floor frontlever Lie face up on the floor, arms extended overhead. Lift the back of the head, shoulders, and heels off the floor simultaneously. Hold the hollow body tension. This is the frontlever activation pattern.
1 — Tuck frontlever On apparatus. Chest to floor, arms overhead, knees to chest. Hold 3–5 seconds. Arms dead straight. The foundational apparatus drill.
2 — Froggy frontlever Chest to floor, arms overhead. Knees out wide, soles of feet together. Hold 3–5 seconds. Arms straight.
3 — Straddle frontlever Chest to floor, arms overhead. Legs in straddle. Hold 3–5 seconds. Arms straight.
4 — Full frontlever Chest to floor, arms overhead. Legs together and pointed. One straight line. Arms dead straight. Hold 5+ seconds.

GRADING CRITERIA
A — Full hold
5+ seconds. Body exactly horizontal — zero pike or sag. Legs together and pointed. Arms dead straight. Scapulae depressed throughout. Controlled entry and exit.

B — Good hold
3–4 seconds. Body within 10° of horizontal. Minimal pike. Arms dead straight.

C — Developing
2–3 seconds. Straddle or froggy permissible. Body within 20°. Arms straight — bend caps at D.

D — Emerging
Tuck or froggy held 3+ seconds at horizontal, OR arms bend at any point.

F — Not demonstrated
Unable to hold any frontlever variation at horizontal, or collapses immediately. This rubric is a living document. Instructors may add qualitative notes to any submission. Borderline cases default to the lower grade with written feedback directing next steps.`,
      },
    ],
  },
];
