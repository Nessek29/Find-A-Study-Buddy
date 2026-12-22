const test = require('node:test');
const assert = require('node:assert/strict');
const StudyBuddy = require('../studybuddy.js');

const me = {
    firstName: 'Sam', lastName: 'Lee', course: 'Programming', level: 'College',
    learningStyle: 'Visual', availability: ['Evening']
};

test('the scores add up to 100 and explain themselves', () => {
    const { points, reasons } = StudyBuddy.score(me, me);
    assert.equal(points, 100);
    assert.equal(reasons.length, 4);
    const opposite = { course: 'Science', level: 'Graduate', learningStyle: 'Auditory', availability: ['Morning'] };
    assert.deepEqual(StudyBuddy.score(me, opposite), { points: 0, reasons: [] });
});

test('matches come best first, without weak ones', () => {
    const matches = StudyBuddy.findMatches(me);
    assert.equal(matches[0].student.firstName, 'Maya');
    const points = matches.map((match) => match.points);
    assert.deepEqual(points, [...points].sort((a, b) => b - a));
    assert.ok(points.every((point) => point >= 30));
});

test('every possible profile has at least one match', () => {
    for (const course of StudyBuddy.COURSES) {
        for (const time of StudyBuddy.TIMES) {
            assert.ok(StudyBuddy.findMatches({ ...me, course, availability: [time] }).length, `${course} ${time}`);
        }
    }
});

test('checks a profile and names each wrong field', () => {
    assert.deepEqual(StudyBuddy.checkProfile(me).profile, me);
    const { errors } = StudyBuddy.checkProfile({ ...me, firstName: '  ', course: 'Magic', availability: ['Never'] });
    assert.deepEqual(Object.keys(errors), ['firstName', 'course', 'availability']);
});

test('joins and leaves groups, but not full ones', () => {
    const joined = StudyBuddy.toggleGroup(StudyBuddy.GROUPS, 'g1');
    assert.equal(StudyBuddy.memberCount(joined[0]), 4);
    assert.deepEqual(StudyBuddy.toggleGroup(joined, 'g1'), StudyBuddy.GROUPS);
    assert.deepEqual(StudyBuddy.toggleGroup(StudyBuddy.GROUPS, 'g3'), StudyBuddy.GROUPS);
});

test('someone who took the last place can still leave', () => {
    const groups = [{ ...StudyBuddy.GROUPS[0], capacity: 4 }];
    const joined = StudyBuddy.toggleGroup(groups, 'g1');
    assert.ok(StudyBuddy.isFull(joined[0]));
    assert.equal(StudyBuddy.toggleGroup(joined, 'g1')[0].joined, false);
});

test('creates a group after checking it', () => {
    const good = { name: ' React  Night ', course: 'Programming', time: 'Evening', capacity: '4' };
    const { groups } = StudyBuddy.createGroup(StudyBuddy.GROUPS, good, 'new');
    assert.equal(groups[0].name, 'React Night');
    assert.equal(StudyBuddy.memberCount(groups[0]), 1);
    for (const bad of [{ name: 'a' }, { course: 'x' }, { time: 'x' }, { capacity: 1 }, { capacity: 'many' },
        { name: 'code & COFFEE' }]) {
        assert.ok(StudyBuddy.createGroup(StudyBuddy.GROUPS, { ...good, ...bad }).error, JSON.stringify(bad));
    }
});

test('ignores damaged saved data', () => {
    for (const bad of [null, '', '{bad', '5', '[null]', '{"firstName":3}']) {
        assert.equal(StudyBuddy.readProfile(bad), null);
        assert.equal(StudyBuddy.readGroups(bad), StudyBuddy.GROUPS);
        assert.deepEqual(StudyBuddy.readMessages(bad), []);
    }
    assert.deepEqual(StudyBuddy.readProfile(JSON.stringify(me)), me);
});
