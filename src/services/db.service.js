class DBService {
  async create(model, data) {
    return await model.create(data);
  }

  async find(
    model,
    { filter = {}, projection = null, options = {}, sort = {}, skip = 0, limit = 0 } = {},
  ) {
    return await model.find(filter, projection, options).sort(sort).skip(skip).limit(limit).exec();
  }

  async findOne(model, filter = {}, projection = null, options = {}) {
    return await model.findOne(filter, projection, options).exec();
  }

  async findMany(model, filter = {}, projection = null, options = {}) {
    return await model.find(filter, projection, options).exec();
  }

  async findById(model, id) {
    return await model.findById(id).exec();
  }

  async updateOne(model, filter, update, options = {}) {
    return await model.updateOne(filter, update, options).exec();
  }

  async updateMany(model, filter, update, options = {}) {
    return await model.updateMany(filter, update, options).exec();
  }

  async updateById(model, id, update, options = {}) {
    return await model.findByIdAndUpdate(id, update, { new: true, ...options }).exec();
  }

  async deleteOne(model, filter, options = {}) {
    return await model.deleteOne(filter, options).exec();
  }

  async deleteMany(model, filter, options = {}) {
    return await model.deleteMany(filter, options).exec();
  }

  async deleteById(model, id) {
    return await model.findByIdAndDelete(id).exec();
  }

  async findPaginated(
    model,
    filter = {},
    { page = 1, limit = 10, sort = {}, projection = null, lean = true } = {},
  ) {
    const skip = (page - 1) * limit;

    const [results, total] = await Promise.all([
      model.find(filter, projection).sort(sort).skip(skip).limit(limit).lean(lean).exec(),
      model.countDocuments(filter),
    ]);

    return {
      results,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
    };
  }

  async aggregatePaginated(
    model,
    pipeline = [],
    { page = 1, limit = 10, sort = null, customFacet = false } = {},
  ) {
    const skip = (page - 1) * limit;

    const defaultFacet = {
      data: [...(sort ? [{ $sort: sort }] : []), { $skip: skip }, { $limit: limit }],
      total: [{ $count: 'count' }],
    };

    const fullPipeline = [
      ...pipeline,
      {
        $facet: customFacet || defaultFacet,
      },
    ];

    const [result] = await model.aggregate(fullPipeline).exec();
    const total = result.total?.[0]?.count || 0;

    return {
      results: result.data || [],
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
    };
  }

  async aggregate(model, pipeline = []) {
    return await model.aggregate(pipeline).exec();
  }
}

export default new DBService();
