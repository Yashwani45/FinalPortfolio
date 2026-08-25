import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Inbox, Mail, Search, CheckCircle2, Clock, Trash2, 
  Send, RefreshCw, X, User, Copy, Check, Filter, AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const ManageMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/contact/messages');
      if (res.data?.messages) {
        setMessages(res.data.messages);
        if (!selectedMessage && res.data.messages.length > 0) {
          setSelectedMessage(res.data.messages[0]);
        }
      }
    } catch (err) {
      toast.error('Failed to load inquiry messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleToggleReplied = async (id) => {
    try {
      const res = await axios.put(`/api/contact/messages/${id}/reply`);
      toast.success('Message status updated!');
      
      // Update local state
      setMessages(prev => prev.map(m => m._id === id ? { ...m, isReplied: !m.isReplied } : m));
      if (selectedMessage && selectedMessage._id === id) {
        setSelectedMessage(prev => ({ ...prev, isReplied: !prev.isReplied }));
      }
    } catch (err) {
      toast.error('Failed to update message status');
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      await axios.delete(`/api/contact/messages/${itemToDelete}`);
      toast.success('Message deleted successfully');
      setDeleteModalOpen(false);
      
      const updated = messages.filter(m => m._id !== itemToDelete);
      setMessages(updated);
      if (selectedMessage && selectedMessage._id === itemToDelete) {
        setSelectedMessage(updated[0] || null);
      }
      setItemToDelete(null);
    } catch (err) {
      toast.error('Failed to delete message');
    }
  };

  const handleCopyEmail = (email) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    toast.success('Email copied to clipboard');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Filtered messages
  const filteredMessages = messages.filter((msg) => {
    const matchesStatus = 
      statusFilter === 'all' || 
      (statusFilter === 'unread' && !msg.isReplied) || 
      (statusFilter === 'replied' && msg.isReplied);
    
    const senderName = `${msg.firstName || ''} ${msg.lastName || ''} ${msg.name || ''}`;
    const matchesSearch = 
      senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.subject?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const unreadCount = messages.filter(m => !m.isReplied).length;
  const repliedCount = messages.filter(m => m.isReplied).length;

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Inbox className="w-5 h-5 text-orange-500" />
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Inquiries & Contact Inbox</h1>
          </div>
          <p className="text-xs text-slate-500">Read client project requests, contact submissions, and send direct replies.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold">
            <span className="text-pink-600 font-bold">{unreadCount}</span>
            <span className="text-slate-500 font-medium">Unread</span>
            <span className="text-slate-300">•</span>
            <span className="text-emerald-600 font-bold">{repliedCount}</span>
            <span className="text-slate-500 font-medium">Replied</span>
          </div>

          <button
            onClick={fetchMessages}
            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            title="Refresh Inbox"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Messages List (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Search & Filter Bar */}
          <div className="space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sender, email, subject..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {['all', 'unread', 'replied'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                    statusFilter === st
                      ? 'bg-pink-600 text-white shadow-md shadow-pink-600/20'
                      : 'bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* List Cards */}
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-24 bg-slate-900/60 rounded-2xl border border-slate-800 animate-pulse" />
              ))}
            </div>
          ) : filteredMessages.length === 0 ? (
            <div className="text-center py-12 bg-slate-900/40 border border-dashed border-slate-800 rounded-3xl">
              <Inbox className="w-10 h-10 text-slate-600 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-400">No messages found</p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
              {filteredMessages.map((msg) => {
                const isSelected = selectedMessage?._id === msg._id;
                const fullName = msg.name || `${msg.firstName || ''} ${msg.lastName || ''}`.trim() || 'Anonymous';

                return (
                  <motion.div
                    key={msg._id}
                    onClick={() => setSelectedMessage(msg)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative group ${
                      isSelected
                        ? 'bg-slate-900 border-pink-500/50 shadow-lg shadow-pink-500/5'
                        : msg.isReplied
                        ? 'bg-slate-900/50 border-slate-800/60 opacity-70 hover:opacity-100'
                        : 'bg-slate-900/90 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    {!msg.isReplied && (
                      <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-pink-500 ring-4 ring-pink-500/10" />
                    )}

                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white truncate max-w-[180px]">{fullName}</span>
                      <span className="text-[10px] text-slate-500">
                        {new Date(msg.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>

                    <h4 className="text-xs font-semibold text-slate-300 truncate mt-1">{msg.subject}</h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-1">{msg.message}</p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Selected Message Details View (7 Cols) */}
        <div className="lg:col-span-7">
          {selectedMessage ? (
            <motion.div 
              key={selectedMessage._id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xl shadow-slate-200/40 space-y-6 text-slate-900"
            >
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold text-base shadow-md">
                    {(selectedMessage.firstName?.[0] || selectedMessage.name?.[0] || 'U').toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      {selectedMessage.name || `${selectedMessage.firstName || ''} ${selectedMessage.lastName || ''}`.trim()}
                    </h2>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-slate-400 font-mono">{selectedMessage.email}</span>
                      <button
                        onClick={() => handleCopyEmail(selectedMessage.email)}
                        className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white transition-colors"
                        title="Copy Email"
                      >
                        {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    selectedMessage.isReplied
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-pink-500/10 text-pink-400 border border-pink-500/20'
                  }`}>
                    {selectedMessage.isReplied ? 'Replied' : 'Pending Action'}
                  </span>
                </div>
              </div>

              {/* Subject & Time */}
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Subject</div>
                <h3 className="text-lg font-extrabold text-slate-900 mt-1">{selectedMessage.subject}</h3>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>Received on {new Date(selectedMessage.createdAt).toLocaleString()}</span>
                </div>
              </div>

              {/* Message Body Content */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800/80">
                <p className="text-xs md:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {selectedMessage.message}
                </p>
              </div>

              {/* Action Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleReplied(selectedMessage._id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      selectedMessage.isReplied
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {selectedMessage.isReplied ? 'Mark as Unread' : 'Mark as Replied'}
                  </button>

                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs transition-all cursor-pointer shadow-lg shadow-orange-500/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Reply via Email
                  </a>
                </div>

                <button
                  onClick={() => {
                    setItemToDelete(selectedMessage._id);
                    setDeleteModalOpen(true);
                  }}
                  className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Delete Message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          ) : (
            <div className="text-center py-24 bg-white border border-slate-200 rounded-3xl text-slate-900 shadow-sm">
              <Mail className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-slate-300">Select a Message</h3>
              <p className="text-xs text-slate-500 mt-1">Choose an inquiry from the left list to view details and reply.</p>
            </div>
          )}
        </div>

      </div>

      {/* Delete Modal */}
      <AnimatePresence>
        {deleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteModalOpen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-6 text-center z-50 text-slate-900 shadow-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-400 mx-auto flex items-center justify-center mb-4">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Delete Message?</h3>
              <p className="text-xs text-slate-400 mt-1">This message will be permanently deleted from your inbox.</p>
              <div className="flex items-center justify-center gap-3 mt-6">
                <button
                  onClick={() => setDeleteModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-800 text-xs font-semibold text-slate-400 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-lg shadow-red-600/20"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ManageMessages;
