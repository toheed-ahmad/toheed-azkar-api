const {
  readData,
  writeData
} = require('../utils/fileHelper');

exports.getAll = (req, res) => {
  res.json(readData());
};

exports.getChapter = (req, res) => {
  const data = readData();

  const chapter = data.chapters.find(
    c => c.chapter_id === req.params.id
  );

  if (!chapter) {
    return res.status(404).json({
      success: false,
      message: 'Chapter not found'
    });
  }

  res.json(chapter);
};

exports.addChapter = (req, res) => {
  const data = readData();

  data.chapters.push(req.body);

  writeData(data);

  res.status(201).json({
    success: true
  });
};

exports.updateChapter = (req, res) => {
  const data = readData();

  const index = data.chapters.findIndex(
    c => c.chapter_id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false
    });
  }

  data.chapters[index] = req.body;

  writeData(data);

  res.json({
    success: true
  });
};

exports.deleteChapter = (req, res) => {
  const data = readData();

  data.chapters =
    data.chapters.filter(
      c => c.chapter_id !== req.params.id
    );

  writeData(data);

  res.json({
    success: true
  });
};