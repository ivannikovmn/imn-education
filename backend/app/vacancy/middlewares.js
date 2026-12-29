const Vacancy = require('./models/Vacancy');

const validateVacancy = (req, res, next) => {
    const errors = {};

    if (!req.body.name || !req.body.name.trim()) {
        errors.name = 'Укажите название воркшопа';
    }

    if (!req.body.description || !req.body.description.trim()) {
        errors.description = 'Добавьте описание воркшопа';
    }

    if (!req.body.about_company || !req.body.about_company.trim()) {
        errors.about_company = 'Укажите автора или источник';
    }

    if (req.body.materials) {
        try {
            const materials = JSON.parse(req.body.materials);

            if (!Array.isArray(materials)) {
                errors.materials = 'Материалы должны быть массивом';
            } else {
                const hasTitles = materials.some((item) =>
                    typeof item === 'object' &&
                    item !== null &&
                    typeof item.title === 'string' &&
                    item.title.trim()
                );

                const invalidMaterial = materials.some((item) => {
                    const url = typeof item === 'string'
                        ? item.trim()
                        : typeof item?.url === 'string'
                            ? item.url.trim()
                            : '';

                    const title = typeof item === 'object' && item !== null
                        ? typeof item.title === 'string' ? item.title.trim() : ''
                        : '';

                    if (!url || !/^https?:\/\/\S+$/i.test(url)) {
                        return true;
                    }

                    if (hasTitles && !title) {
                        return true;
                    }

                    return false;
                });

                if (invalidMaterial) {
                    errors.materials = hasTitles
                        ? 'Укажите название и корректный URL для каждого материала'
                        : 'Укажите корректные ссылки, начиная с http:// или https://';
                }
            }
        } catch {
            errors.materials = 'Не удалось прочитать список материалов';
        }
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).send(errors);
    }

    next();
};

const isAuthorVacancy = async (req, res, next) => {
    const id = req.params.id || req.body.id;
    const vacancy = await Vacancy.findByPk(id);

    if (!vacancy) {
        return res.status(404).send({
            message: 'Воркшоп не найден',
        });
    }

    if (vacancy.userId === req.user.id) {
        return next();
    }

    return res.status(403).send({
        message: 'Доступ запрещён',
    });
};

module.exports = {
    validateVacancy,
    isAuthorVacancy,
};
