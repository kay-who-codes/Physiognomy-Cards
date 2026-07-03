const DATA = [

  // ── GENERAL / OVERVIEW ────────────────────────────────────────────────────

  { category: "General", setting: "Face Sides", spice: 0,
    text: "Their left side reveals social and emotional nature. Their right side reveals professional and logical nature. When reading someone, cover each side in turn to see two very different people." },

  { category: "General", setting: "Face Sides", spice: 1,
    text: "The left side of the face tends to be more relaxed and emotionally expressive. The right side tends to be more composed and controlled. In photos, the subject usually shows you the side they want you to see." },

  { category: "General", setting: "Face Sides", spice: 2,
    text: "Asymmetry between face sides is normal and revealing. A significantly more developed left side suggests someone who leads with emotion; a more developed right side suggests someone who leads with logic — even if they don't admit it." },

  { category: "General", setting: "First Impressions", spice: 0,
    text: "Physiognomy is not destiny — it reveals tendencies, not certainties. Use it as a starting hypothesis to refine through conversation, not a verdict to act on silently." },

  { category: "General", setting: "First Impressions", spice: 1,
    text: "The face you're born with sets a baseline. The face someone has at 40 is largely one they've earned — habits, emotions, and lifestyle carve themselves into the structure over decades." },

  { category: "General", setting: "First Impressions", spice: 2,
    text: "Look for clusters of signals, not single features. One curved eyebrow means little; curved eyebrows, large lower eyelid curves, and a high brow together paint a consistent picture of someone emotionally expressive and socially driven." },

  { category: "General", setting: "Reading Context", spice: 0,
    text: "Always factor in baseline: how does this person look when relaxed? Stress, fatigue, and performance all shift facial expression. Physiognomy reads the resting state, not a moment of arousal." },

  { category: "General", setting: "Reading Context", spice: 1,
    text: "Cross-reference physiognomy with voice, posture, and word choice. A person with logical face features who speaks in vivid metaphors is revealing a richer inner life than their face alone suggests." },

  // ── EYELIDS ───────────────────────────────────────────────────────────────

  { category: "Eyelids", setting: "Brain Dominance", spice: 0,
    text: "Hidden eyelids (monolids, or eyelids covered by a fold) suggest dominant left-brain processing: logic and analysis come first, with emotional response following after." },

  { category: "Eyelids", setting: "Brain Dominance", spice: 0,
    text: "Double eyelids (a visible crease showing a second lid) suggest dominant right-brain processing: emotion and intuition come first, with logical analysis following." },

  { category: "Eyelids", setting: "Brain Dominance", spice: 1,
    text: "Someone with hidden eyelids may seem cool or hard to read at first. They're not unfeeling — their feelings arrive second, after they've processed the situation logically. Give them time and space to catch up." },

  { category: "Eyelids", setting: "Brain Dominance", spice: 1,
    text: "Someone with prominent double eyelids may seem to react before they've thought things through. That's because they have — emotionally. The logic arrives later, often privately, to justify what they already felt." },

  { category: "Eyelids", setting: "Brain Dominance", spice: 2,
    text: "In negotiation: a hidden-eyelid counterpart needs data, structure, and rationale first. Lead with logic, then introduce the emotional benefit. Reverse this for double-eyelid counterparts — lead with how it feels, then justify the numbers." },

  // ── LOWER EYELID ─────────────────────────────────────────────────────────

  { category: "Lower Eyelid", setting: "Social Openness", spice: 0,
    text: "The lower eyelid curve reveals social openness. The right lower lid governs openness to impersonal contact and strangers; the left lower lid governs openness to acquaintances and familiar people." },

  { category: "Lower Eyelid", setting: "Social Openness", spice: 0,
    text: "Very curved lower eyelids signal high social openness and genuine presence with people. The downside: susceptibility to gullibility, over-trust, and emotional vulnerability in social situations." },

  { category: "Lower Eyelid", setting: "Social Openness", spice: 1,
    text: "Slightly curved lower eyelids indicate social flexibility — this person can open up or hold back depending on the context. They're neither naively trusting nor chronically guarded." },

  { category: "Lower Eyelid", setting: "Social Openness", spice: 1,
    text: "Very straight lower eyelids signal high social wariness. This person is shrewd and judgemental at first meeting — not hostile, but assessing. They need more time and evidence before they let you in." },

  { category: "Lower Eyelid", setting: "Social Openness", spice: 2,
    text: "If someone has a very curved right lower lid but straight left lower lid, they're warm and open with strangers but actually more guarded with people they know. They've been hurt by those close to them more than by outsiders." },

  { category: "Lower Eyelid", setting: "Social Openness", spice: 2,
    text: "Straight lower lids + high social wariness doesn't mean disinterest. It means this person is operating a filter. Pass the filter and their loyalty tends to be unusually strong precisely because it was earned." },

  // ── EYEBROWS — THICKNESS ─────────────────────────────────────────────────

  { category: "Eyebrows", setting: "Thickness", spice: 0,
    text: "Eyebrow thickness toward the inner end (starter brows) indicates a person who loves beginning new projects — energised by initiation, potential, and the excitement of starting." },

  { category: "Eyebrows", setting: "Thickness", spice: 0,
    text: "Even eyebrow thickness from inner to outer end indicates balance: this person is roughly equally energised by starting and finishing tasks. They're reliable across the whole lifecycle of a project." },

  { category: "Eyebrows", setting: "Thickness", spice: 0,
    text: "Eyebrow thickness toward the outer end (ender brows) indicates someone who finds their energy in completion and follow-through. They may be slow to start but tenacious once committed." },

  { category: "Eyebrows", setting: "Thickness", spice: 1,
    text: "Starter-brow people often accumulate unfinished projects. They're not flaky — they genuinely loved each one at the start. The trick is structuring their work so finishing feels like beginning something new." },

  { category: "Eyebrows", setting: "Thickness", spice: 1,
    text: "Ender-brow people are the ones you want on a long-haul project. They often underestimate how much they'll enjoy the process, because their energy is future-oriented — toward the destination, not the journey." },

  { category: "Eyebrows", setting: "Thickness", spice: 2,
    text: "Pairing a starter-brow person with an ender-brow person is a natural team structure. One generates momentum; one closes the loop. Problems arise when both are starters — projects multiply but never land." },

  // ── EYEBROWS — HAIRINESS ─────────────────────────────────────────────────

  { category: "Eyebrows", setting: "Hairiness", spice: 0,
    text: "Very thick, dense eyebrow hair indicates high intellectual range: this person can juggle multiple threads of thought, context-switch readily, and hold complex, competing ideas in mind simultaneously." },

  { category: "Eyebrows", setting: "Hairiness", spice: 0,
    text: "Average eyebrow density indicates balanced cognitive flexibility — able to multitask when needed, but also able to settle into deep focus. Neither extreme serves as their default." },

  { category: "Eyebrows", setting: "Hairiness", spice: 0,
    text: "Sparse eyebrow hair indicates a preference for focused, single-threaded thinking. This person does their best work with one problem at a time, deep in it, with minimal context-switching." },

  { category: "Eyebrows", setting: "Hairiness", spice: 1,
    text: "Very bushy-browed people often thrive in chaotic, fast-moving environments — they're not overwhelmed, they're stimulated. Put them somewhere too quiet and they'll create their own chaos." },

  { category: "Eyebrows", setting: "Hairiness", spice: 1,
    text: "Sparse-browed people may be misread as slow or unresponsive when given too many simultaneous demands. They're not — they're waiting to finish the current thought properly before engaging the next one." },

  { category: "Eyebrows", setting: "Hairiness", spice: 2,
    text: "In a meeting: the dense-browed person has already connected your current agenda item to three other topics and is waiting for you to catch up. The sparse-browed person is still fully processing item two. Both are right on time — for different things." },

  // ── EYEBROWS — SHAPE ─────────────────────────────────────────────────────

  { category: "Eyebrows", setting: "Shape", spice: 0,
    text: "Curved eyebrows indicate social and emotional intelligence as the primary thinking style. This person naturally processes the world through people, feelings, and relationships." },

  { category: "Eyebrows", setting: "Shape", spice: 0,
    text: "Straight eyebrows indicate a logical, systematic thinking style. This person gravitates toward structure, consistency, and clear cause-and-effect reasoning." },

  { category: "Eyebrows", setting: "Shape", spice: 0,
    text: "Angled eyebrows (a distinct peak or kink) indicate a managerial, questioning thinking style. This person naturally assesses, challenges, and organises — they want to know why before they commit to how." },

  { category: "Eyebrows", setting: "Shape", spice: 1,
    text: "Curved-brow people in conflict may interpret logical pushback as personal rejection. They're not wrong to feel something — they've just processed the disagreement through the emotional channel first." },

  { category: "Eyebrows", setting: "Shape", spice: 1,
    text: "Straight-brow people may struggle to name what they're feeling, not because they don't feel things, but because their default system doesn't route inputs through emotion first. Give them frameworks for feelings and they'll use them." },

  { category: "Eyebrows", setting: "Shape", spice: 2,
    text: "Angled-brow people are natural advocates and critical thinkers. In a team: invaluable for quality control and strategy. In a meeting where you need buy-in without questions: a potential friction point. Bring them in early or expect them to derail the reveal." },

  // ── EYEBROWS — HEIGHT ─────────────────────────────────────────────────────

  { category: "Eyebrows", setting: "Height", spice: 0,
    text: "Measure eyebrow height from the top edge, not the bottom. High brows (large distance from eye to brow) indicate someone who keeps ideas primarily in their head — a private thinker who processes internally before speaking." },

  { category: "Eyebrows", setting: "Height", spice: 0,
    text: "Average eyebrow height indicates flexible thought-sharing. This person can think out loud or think privately, adjusting to the context and the audience." },

  { category: "Eyebrows", setting: "Height", spice: 0,
    text: "Low eyebrows (sitting close to the eyes) indicate a verbal thinker — ideas go out of the mouth as they're formed, and come back in through the ears. They think best through conversation, debate, and dialogue." },

  { category: "Eyebrows", setting: "Height", spice: 1,
    text: "High-brow people often appear to have fully-formed opinions when they finally share them. That's because they've been refining those opinions internally for much longer than you'd guess. Their silence was not absence of thought." },

  { category: "Eyebrows", setting: "Height", spice: 1,
    text: "Low-brow people (by placement, not the other thing) aren't rambling — they're thinking. Interrupting them mid-thought is interrupting their cognitive process itself, not just their sentence." },

  { category: "Eyebrows", setting: "Height", spice: 2,
    text: "Pairing a high-brow thinker with a low-brow thinker in brainstorming sessions can be explosive — one generates out loud and stirs ideas into existence; the other retreats, synthesises deeply, and returns with something unexpected. Let both have their mode." },

  // ── EYEBROWS — EMOTIONAL RANGE ────────────────────────────────────────────

  { category: "Eyebrows", setting: "Emotional Range", spice: 0,
    text: "Emotional range is read from the variance between the highest and lowest points of the eyebrow across its length. Large variance = large emotional range; low variance = emotional steadiness." },

  { category: "Eyebrows", setting: "Emotional Range", spice: 0,
    text: "Large eyebrow variance (dramatic peaks and troughs) indicates emotional spikes — this person experiences feelings intensely and in swings. Their highs are high; their lows are low." },

  { category: "Eyebrows", setting: "Emotional Range", spice: 0,
    text: "Moderate eyebrow variance indicates balanced emotional expression. This person feels things meaningfully but maintains some regulation — they're not flat, but they're not volatile." },

  { category: "Eyebrows", setting: "Emotional Range", spice: 0,
    text: "Low eyebrow variance (flat, even brows) indicates emotional calm. This person rarely spikes in either direction. They may appear unmoved even when genuinely affected — their face simply doesn't amplify internal states." },

  { category: "Eyebrows", setting: "Emotional Range", spice: 1,
    text: "High emotional range is not instability — it's amplitude. In good times, these people are genuinely ecstatic. In hard times, they genuinely suffer. The key is whether they can regulate that amplitude, not eliminate it." },

  { category: "Eyebrows", setting: "Emotional Range", spice: 2,
    text: "Low emotional range can be misread as coldness. This person is simply not broadcasting. They may care deeply while appearing unmoved. Don't mistake the calm channel for an empty one." },

  // ── EYEBROWS — UNIBROW ────────────────────────────────────────────────────

  { category: "Eyebrows", setting: "Unibrow", spice: 1,
    text: "A unibrow — where the eyebrows connect across the bridge of the nose — indicates a non-stop thinker. Their mind rarely fully powers down, and they tend toward long, complex sentences with many subordinate clauses, nested ideas, and — yes — many commas." },

  { category: "Eyebrows", setting: "Unibrow", spice: 1,
    text: "Unibrow thinkers don't do well with rushed timelines. Their thoughts are deeply interconnected — cutting the process short doesn't speed them up, it just means they deliver an incomplete version of something that was meant to be whole." },

  { category: "Eyebrows", setting: "Unibrow", spice: 2,
    text: "The unibrow thinker in the room is probably still on a previous thought when the conversation has moved on. That's not distraction — they're chasing a thread you dropped. Given time, they usually come back with the thing everyone else missed." },

  // ── EYEBROW EMPATHY ──────────────────────────────────────────────────────

  { category: "Eyebrows", setting: "Empathy", spice: 0,
    text: "Higher eyebrow placement correlates with greater empathy. Someone whose brows sit notably high above their eyes tends to be more attuned to others' emotional states, more sensitive to social atmosphere." },

  { category: "Eyebrows", setting: "Empathy", spice: 1,
    text: "High-brow empathetic types can sense the mood of a room before anyone has said a word. The downside: they absorb that mood, too. In difficult environments, they're among the first to be affected." },

  { category: "Eyebrows", setting: "Empathy", spice: 2,
    text: "In leadership: a high-brow leader listens deeply and reads their team well. The risk is over-accommodation — feeling everyone's needs so acutely that making unpopular decisions becomes genuinely painful for them, not just politically difficult." },

  // ── NOSE ─────────────────────────────────────────────────────────────────

  { category: "Nose", setting: "Size & Reach", spice: 0,
    text: "A 'nose-rich' face is one where the nose is substantial and reaches high on the face — ideally up to or near the eyebrow line. This indicates high independence, audacity, tenacity, and determination." },

  { category: "Nose", setting: "Size & Reach", spice: 0,
    text: "A nose that reaches high toward the forehead suggests the person has a large personal territory — physically, emotionally, and professionally. They need space, and they tend to carve it out whether or not it's offered." },

  { category: "Nose", setting: "Size & Reach", spice: 1,
    text: "High-reaching noses correlate with tenacity: these people don't give up easily. Their determination isn't always noisy — a quiet person with a prominent nose may be the most quietly unstoppable person in the room." },

  { category: "Nose", setting: "Size & Reach", spice: 1,
    text: "Audacity reads in the nose. A substantial, forward-projecting nose is often found on people who take risks others won't — not because they don't see the risk, but because their drive overrides the hesitation." },

  { category: "Nose", setting: "Size & Reach", spice: 2,
    text: "Don't confuse a prominent nose with aggression. The independence it signals is self-directed: these people don't need you to validate their path. What reads as audacity from outside is just them operating at their own pace on their own terms." },

  { category: "Nose", setting: "Nostrils", spice: 0,
    text: "Wide nostrils suggest high energy expenditure and generosity — this person tends to operate at full throttle and can be generous to a fault. Narrow nostrils suggest more careful, conserved energy output and a more measured approach to giving." },

  { category: "Nose", setting: "Nostrils", spice: 1,
    text: "Flared or rounded nostril wings indicate someone comfortable with risk — they breathe fully even in uncomfortable situations. Pinched nostrils can indicate someone who unconsciously constricts themselves in moments of anxiety or over-caution." },

  { category: "Nose", setting: "Bridge", spice: 0,
    text: "A straight nose bridge indicates directness and consistency in how this person presents themselves. A curved or bumped bridge can suggest someone who has navigated significant obstacles in forming their identity." },

  { category: "Nose", setting: "Bridge", spice: 1,
    text: "A high, defined nose bridge often appears alongside strong willpower. This person is hard to redirect once committed. They're not rigid — they just require genuine reason, not just social pressure, to change course." },

  // ── EYES ──────────────────────────────────────────────────────────────────

  { category: "Eyes", setting: "Spacing", spice: 0,
    text: "Wide-set eyes suggest a broad, tolerant perspective — this person is naturally comfortable with difference, ambiguity, and complexity. They tend not to be dogmatic." },

  { category: "Eyes", setting: "Spacing", spice: 0,
    text: "Close-set eyes suggest focused attention and detail orientation. This person narrows in rather than panning out. They're excellent at precision work but may miss the forest for the trees." },

  { category: "Eyes", setting: "Spacing", spice: 1,
    text: "Wide-set people may frustrate close-set people in meetings: the wide-set person wants to explore all angles; the close-set person wants to solve the specific problem in front of them. Neither is wrong." },

  { category: "Eyes", setting: "Size", spice: 0,
    text: "Large eyes are associated with openness, imagination, and idealism. People with large eyes tend to take in a great deal — visually, emotionally, informationally — and can be easily overstimulated in chaotic environments." },

  { category: "Eyes", setting: "Size", spice: 0,
    text: "Smaller, deeper-set eyes are associated with depth of focus and a more guarded internal life. These people may be harder to read on first meeting, but their observations tend to be precise and considered." },

  { category: "Eyes", setting: "Shape", spice: 1,
    text: "Almond-shaped eyes (tapered at both inner and outer corners) are associated with balance — neither fully introverted nor extroverted, neither purely logical nor purely emotional. A flexible, adaptive presence." },

  { category: "Eyes", setting: "Shape", spice: 1,
    text: "Round eyes suggest spontaneity and a reactive, present-moment orientation. This person is often highly intuitive and quick to respond — which can be their greatest asset or their most pressing liability, depending on context." },

  { category: "Eyes", setting: "Shape", spice: 2,
    text: "Downturned outer eye corners are associated with someone who internalises disappointment rather than externalising it. They may appear melancholic even when content — watch for the eyes lifting when they're genuinely engaged. That's when you have their real attention." },

  // ── FOREHEAD ──────────────────────────────────────────────────────────────

  { category: "Forehead", setting: "Height", spice: 0,
    text: "A tall forehead indicates a long memory for ideas and a tendency toward abstract, conceptual thinking. These people are often intellectually curious and enjoy thinking for its own sake." },

  { category: "Forehead", setting: "Height", spice: 0,
    text: "A lower forehead (relative to face proportion) indicates a more practical, immediate orientation. This person is less interested in theory and more engaged by direct application and concrete results." },

  { category: "Forehead", setting: "Height", spice: 1,
    text: "Tall-forehead people often need a 'so what?' nudge. They can generate ideas at length before noticing that the person across from them needed a decision five minutes ago." },

  { category: "Forehead", setting: "Width", spice: 0,
    text: "A broad forehead is associated with intellectual confidence and a wide sphere of interest. A narrower forehead often accompanies greater specialisation — depth over breadth in mental focus." },

  { category: "Forehead", setting: "Width", spice: 1,
    text: "Broad-foreheaded people often enjoy being the smartest person in a room of generalists. Put them in a room of specialists in a field they don't know, and watch how they recalibrate — the adjustment usually happens faster than expected." },

  { category: "Forehead", setting: "Lines", spice: 1,
    text: "Horizontal forehead lines etched over time indicate habitual worry or deep long-term thinking. These aren't stress lines so much as evidence of sustained internal processing — a life spent living significantly in the mind." },

  { category: "Forehead", setting: "Lines", spice: 2,
    text: "A single deep vertical line between the eyebrows (the 'elevens' crease) appears in people who concentrate intensely and frequently. It's the mark of focused effort held over many years — less a stress signal than a focus scar." },

  // ── LIPS & MOUTH ──────────────────────────────────────────────────────────

  { category: "Lips", setting: "Fullness", spice: 0,
    text: "Full lips are associated with generosity of expression, sensory richness, and strong verbal communication. These people often lead with words and physical warmth." },

  { category: "Lips", setting: "Fullness", spice: 0,
    text: "Thin lips are associated with precision in speech and a preference for economy of expression. These people say less and mean more of it — every word tends to carry more weight." },

  { category: "Lips", setting: "Fullness", spice: 1,
    text: "Full upper lip: this person talks as much as they listen, often more. Full lower lip: this person enjoys receiving — attention, experience, pleasure. Both full: a classic communicator who wants to be fully engaged and engaging in return." },

  { category: "Lips", setting: "Corners", spice: 1,
    text: "Natural upturned lip corners (a resting near-smile) suggest an optimistic or socially open disposition — this person defaults toward warmth in ambiguous situations. Downturned corners at rest suggest caution or accumulated disappointment as a baseline stance." },

  { category: "Lips", setting: "Corners", spice: 2,
    text: "Don't confuse resting lip corners with mood. A naturally downturned mouth at rest doesn't mean this person is unhappy or unfriendly — it's structure, not expression. The real data is in the movement, not the baseline." },

  // ── CHIN & JAW ─────────────────────────────────────────────────────────

  { category: "Chin & Jaw", setting: "Jaw Width", spice: 0,
    text: "A wide jaw is associated with physical endurance, stubbornness (in the positive sense — consistency), and stamina. These people tend to outlast problems rather than solve them cleverly." },

  { category: "Chin & Jaw", setting: "Jaw Width", spice: 0,
    text: "A narrow jaw is associated with sensitivity, finesse, and a more analytical approach to obstacles. These people prefer elegant solutions over brute persistence." },

  { category: "Chin & Jaw", setting: "Chin Shape", spice: 0,
    text: "A strong, projecting chin indicates willpower and a tendency to push forward under pressure. These people resist being told what to do and need to arrive at conclusions through their own process." },

  { category: "Chin & Jaw", setting: "Chin Shape", spice: 0,
    text: "A receding chin is associated with diplomacy, adaptability, and a tendency to defer in conflict. Not weakness — strategy. These people pick their battles and prefer harmony to victory." },

  { category: "Chin & Jaw", setting: "Chin Shape", spice: 1,
    text: "A cleft chin is associated with magnetic personal presence and a tendency to attract attention without seeking it. People with cleft chins often have complicated relationships with the spotlight — drawn to it, unsettled by it." },

  { category: "Chin & Jaw", setting: "Jaw Width", spice: 2,
    text: "Wide-jaw stamina people are the last ones standing on long projects. They don't necessarily work harder — they just maintain better. Burnout affects them later and they recover faster. Use this wisely; don't exploit it." },

  // ── CHEEKS ─────────────────────────────────────────────────────────────

  { category: "Cheeks", setting: "Prominence", spice: 0,
    text: "High, prominent cheekbones are associated with authority and charisma. These people carry a natural air of command — they often lead even when not assigned to." },

  { category: "Cheeks", setting: "Prominence", spice: 0,
    text: "Lower, flatter cheek structure is associated with a more collaborative, peer-level energy. These people are often more comfortable facilitating than directing." },

  { category: "Cheeks", setting: "Prominence", spice: 1,
    text: "High cheekbones have long been associated with cultural beauty ideals, but their physiognomic reading is about projection: these people project presence. Whether they want to lead or not, they're noticed." },

  { category: "Cheeks", setting: "Fullness", spice: 1,
    text: "Full, rounded cheeks suggest warmth, nurturing energy, and a strong social drive. These people are often the connective tissue in groups — they hold relationships together through sustained attentiveness." },

  { category: "Cheeks", setting: "Fullness", spice: 2,
    text: "Hollow cheeks can suggest either high intensity or high cost — someone who has burned a great deal to get where they are, or someone who naturally holds themselves at a lean, focused, slightly austere level of being." },

  // ── EARS ─────────────────────────────────────────────────────────────────

  { category: "Ears", setting: "Size", spice: 0,
    text: "Large ears are associated with strong listening instincts and an ability to absorb and retain auditory information. These people often remember conversations verbatim and notice tone as much as content." },

  { category: "Ears", setting: "Size", spice: 0,
    text: "Small ears can suggest selectivity in what gets through — these people filter heavily and engage with what they've decided is relevant. They're not ignoring you; they're curating." },

  { category: "Ears", setting: "Placement", spice: 1,
    text: "High-set ears (the top of the ear above the eyebrow line) are associated with quick information processing and a fast response time. Low-set ears suggest more deliberate, slower-to-react processing — often more thorough." },

  { category: "Ears", setting: "Lobes", spice: 1,
    text: "Large, pendulous ear lobes have traditionally been associated in multiple cultures with wisdom, longevity, and wealth. In practice, they tend to appear on people with a long-term, patient orientation to life." },

];