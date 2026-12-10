
const Apply = require('../../applies/Apply');
const Resume = require('../../resume/models/Resume');
const Vacancy = require('../../vacancy/models/Vacancy');

async function getUserContext(userId) {
    const resumes = await Resume.findAll({
        where: { userId },
        attributes: ['id'],
    });

    const resumeIds = resumes.map((resume) => resume.id);

    if (resumeIds.length === 0) {
        return {
            applications: [],
        };
    }

    const applies = await Apply.findAll({
        where: {
            resumeId: resumeIds,
        },
        attributes: ['status'],
        include: [
            {
                model: Vacancy,
                as: 'vacancy',
                attributes: ['name', 'event_date', 'address'],
            },
        ],
    });

    return {
        applications: applies.map((apply) => ({
            status: apply.status,
            workshop: apply.vacancy?.name ?? null,
            eventDate: apply.vacancy?.event_date ?? null,
            address: apply.vacancy?.address ?? null,
        })),
    };
}

module.exports = { getUserContext };
