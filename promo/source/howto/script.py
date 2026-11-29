# Captions for the "How to use TrainTanmay" video (captions only, no voice; music underneath).
# Each step: (id, chapter, caption, None). The recording holds each step until its caption has been
# on screen long enough to read (see read_time), so timings follow the words.
CHAPTERS = {
    'home': 'Welcome', 'nav': 'Getting around', 'dt': 'Design & Technology', 'ph': 'Physics',
    'ch': 'Chemistry', 'ma': 'Maths', 'es': 'ESAT', 'fo': 'Focus', 'save': 'Your progress',
    'league': 'Study leagues', 'access': 'Make it yours', 'end': 'Help',
}
STEPS = [
    ('hi', 'home', "Welcome to TrainTanmay: free A level revision apps, made by a student, for students.", None),
    ('worlds', 'home', "Each world on the start screen is its own app. Pick one to jump in.", None),
    ('subjects', 'home', "Not taking them all? Your subjects fades out the ones you don't need.", None),

    ('dthome', 'nav', "Every app works the same way. Your progress and what's due are on its home page.", None),
    ('topnav', 'nav', "The sections are along the top: topics, labs, flashcards, exam questions, papers and more.", None),
    ('logo', 'nav', "Tap the logo to switch apps, open your study league, or save your progress.", None),
    ('jump', 'nav', "Or press Ctrl K and type anything to jump straight to it.", None),

    ('topic', 'dt', "Design & Technology covers all of Edexcel 9DT0. Every topic has notes, key terms, flashcards and a quiz.", None),
    ('exam', 'dt', "Exam Qs has every Paper 1 question since 2019. Write your answer, then reveal the mark scheme.", None),
    ('dtlab', 'dt', "Labs let you play with the ideas, like this compound gear train.", None),

    ('phtopic', 'ph', "Physics covers OCR A, with notes, equations and key definitions for every topic.", None),
    ('phlab', 'ph', "There are nearly fifty labs, from circuits to real space missions.", None),
    ('phbank', 'ph', "Practice questions are cut straight out of past papers, each with its own mark scheme.", None),
    ('sheet', 'ph', "And the data sheet is always one tap away.", None),

    ('naming', 'ch', "New in Chemistry: the naming lab. Type a formula and see the molecule and its IUPAC name.", None),
    ('drill', 'ch', "Calculation drills give you new numbers every time, marked instantly with a worked solution.", None),
    ('rxmap', 'ch', "The reaction map links every organic reaction, with its reagents and conditions.", None),
    ('chvid', 'ch', "And hundreds of videos, sorted by topic, play right inside the app.", None),

    ('practice', 'ma', "Maths has over 8,000 exam questions. Pick your courses and start a set.", None),
    ('maq', 'ma', "Answer on paper, then check the mark scheme and mark yourself.", None),
    ('vis', 'ma', "Visualisers help with topics that are hard to picture. Drag them and change the numbers.", None),

    ('eshome', 'es', "The ESAT app uses real ENGAA, NSAA and TMUA questions, filtered to the current spec.", None),
    ('esbuild', 'es', "Build a timed mock or a practice set, or target your weak points.", None),
    ('mental', 'es', "Mental maths rounds build speed without a calculator.", None),

    ('timer', 'fo', "Focus is for revision away from the apps. Pick a length and a subject, then start.", None),
    ('float', 'fo', "The timer then floats over every app, and your focus time counts too.", None),
    ('tasks', 'fo', "Add tasks with due dates, then tick them off as you go.", None),
    ('plan', 'fo', "The planner turns your NEA or EPQ into a timeline you can keep on track.", None),

    ('local', 'save', "Your progress saves in your browser automatically. No account needed.", None),
    ('google', 'save', "Download a backup, or sign in with Google to sync your phone, laptop and school computer.", None),

    ('lg1', 'league', "Study leagues are weekly leaderboards with your friends.", None),
    ('lg2', 'league', "They count your active revision minutes in every app.", None),
    ('lg3', 'league', "Share your league code to invite people. There's a new crown to win every week.", None),

    ('dys', 'access', "Tap Aa for a dyslexia-friendly font.", None),
    ('theme', 'access', "Switch to dark mode, or a softer, warmer background.", None),
    ('lang', 'access', "And read everything in Welsh or Scottish Gaelic from the logo menu.", None),

    ('bug', 'end', "Spot a mistake? Tap Report a bug. It really helps.", None),
    ('bye', 'end', "That's the tour. Good luck with your revision!", None),
]


def read_time(text):
    """Seconds a caption stays up: about 3.3 words a second, never under 2.6 s."""
    return round(max(2.6, len(text.split()) / 3.3 + 0.8), 2)


if __name__ == '__main__':
    # writes captions.json, which the recordings use to hold each step long enough to read
    import json, os
    here = os.path.dirname(os.path.abspath(__file__))
    d = {s[0]: read_time(s[3] or s[2]) for s in STEPS}
    json.dump(d, open(os.path.join(here, 'captions.json'), 'w'), indent=1)
    print(len(d), 'captions,', round(sum(d.values()), 1), 's of reading time')
