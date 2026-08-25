import ContactMessage from '../models/ContactMessage.js';

// @desc    Submit a contact message (Public form)
// @route   POST /api/contact
// @access  Public
export const sendMessage = async (req, res) => {
  const { firstName, lastName, email, subject, message } = req.body;

  if (!firstName || !lastName || !email || !subject || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const newMessage = await ContactMessage.create({
      firstName,
      lastName,
      email,
      subject,
      message,
    });



    return res.status(201).json({ message: 'Message sent successfully! I will get back to you soon.', newMessage });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to submit contact message', error: error.message });
  }
};

// @desc    Get all messages (Admin inbox)
// @route   GET /api/contact/messages
// @access  Private/Admin
export const getMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find({}).sort({ createdAt: -1 });
    return res.status(200).json({ messages });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving messages', error: error.message });
  }
};

// @desc    Toggle mark message as replied
// @route   PUT /api/contact/messages/:id/reply
// @access  Private/Admin
export const toggleRepliedStatus = async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    message.isReplied = !message.isReplied;
    await message.save();

    return res.status(200).json({ message: 'Message status updated successfully', message });
  } catch (error) {
    return res.status(500).json({ message: 'Error updating message status', error: error.message });
  }
};

// @desc    Delete a message
// @route   DELETE /api/contact/messages/:id
// @access  Private/Admin
export const deleteMessage = async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    return res.status(200).json({ message: 'Message deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting message', error: error.message });
  }
};
