import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNotifications } from '../../../redux/actions/homeActions';

const formatDate = (dateString) => {
    if (!dateString) return { day: '', month: '', full: '' };
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('default', { month: 'short' });
    const full = date.toLocaleDateString('default', { year: 'numeric', month: 'long', day: 'numeric' });
    return { day, month, full };
};

const NewsAnnouncements = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedNotification, setSelectedNotification] = useState(null);
    const dispatch = useDispatch();

    // Ensure allNews is always an array
    const notifications = useSelector((state) => state.home.notifications);
    const allNews = Array.isArray(notifications) ? notifications : [];

    useEffect(() => {
        dispatch(fetchNotifications());
    }, [dispatch]);

    // Only show the first 3 on the main page
    const displayedNews = allNews.slice(0, 3);

    const handleNotificationClick = (news) => {
        setSelectedNotification(news);
    };

    const renderNewsContent = (news) => {
        const { day, month } = formatDate(news.startDate);
        return (
            <>
                <div className="bg-gradient-to-br from-[#3E7A4F] to-[#2E6B5E]/10 text-[#2E6B5E] rounded-lg p-3 text-center min-w-[70px] shrink-0 flex flex-col justify-center transition group-hover:bg-gradient-to-br from-[#3E7A4F] to-[#2E6B5E] group-hover:text-white">
                    <span className="font-bold text-xl leading-none">{day}</span>
                    <span className="text-xs font-semibold uppercase">{month}</span>
                </div>
                <div className="flex flex-col justify-center">
                    {news.groupHeaderText && (
                        <span className="text-xs font-bold text-[#F59E0B] uppercase mb-1 tracking-wider">{news.groupHeaderText}</span>
                    )}
                    <h4 className="font-bold text-lg text-gray-800 group-hover:text-[#F59E0B] transition">{news.msgForTitle || news.linkTitle}</h4>
                    <p className="text-gray-500 text-sm mt-1">{news.msg}</p>
                </div>
            </>
        );
    };

    return (
        <section className="py-20 px-6 bg-gray-100">
            <div className="max-w-4xl mx-auto">
                {/* Latest News */}
                <div className="bg-white rounded-2xl shadow-xl p-8 relative">
                    <div className="flex justify-between items-center mb-8 border-b pb-4">
                        <h3 className="text-2xl font-bold text-[#2E6B5E]">Latest News</h3>
                        {allNews.length > 3 && (
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="text-[#F59E0B] font-semibold hover:underline"
                            >
                                View All
                            </button>
                        )}
                    </div>
                    <div className="space-y-6">
                        {displayedNews.length > 0 ? displayedNews.map((news, i) => (
                            <div
                                key={news.notificationId || i}
                                onClick={() => handleNotificationClick(news)}
                                className="flex gap-4 group cursor-pointer border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                            >
                                {renderNewsContent(news)}
                            </div>
                        )) : (
                            <p className="text-gray-500 italic text-center py-4">No announcements available at the moment.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal for "View All" */}
            {isModalOpen && (
                <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center p-6 border-b bg-[#F8FAFC]">
                            <h3 className="text-2xl font-bold text-[#2E6B5E]">All News & Announcements</h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>
                        <div className="overflow-y-auto p-6 space-y-6">
                            {allNews.length > 0 ? allNews.map((news, i) => (
                                <div
                                    key={news.notificationId || i}
                                    onClick={() => handleNotificationClick(news)}
                                    className="flex gap-4 group cursor-pointer border-b border-gray-100 pb-4 last:border-0 last:pb-0 hover:bg-[#F8FAFC] p-2 rounded-lg transition"
                                >
                                    {renderNewsContent(news)}
                                </div>
                            )) : (
                                <p className="text-gray-500 italic text-center">No announcements to display.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Modal for Notification Details */}
            {selectedNotification && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        {/* Header */}
                        <div className="flex justify-between items-center p-6 border-b bg-gradient-to-r from-[#3E7A4F] to-[#25520b] text-white">
                            <div className="flex flex-col">
                                {selectedNotification.groupHeaderText && (
                                    <span className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider mb-1">
                                        {selectedNotification.groupHeaderText}
                                    </span>
                                )}
                                <h3 className="text-xl font-bold leading-tight">
                                    {selectedNotification.msgForTitle || selectedNotification.linkTitle}
                                </h3>
                            </div>
                            <button
                                onClick={() => setSelectedNotification(null)}
                                className="text-gray-300 hover:text-white p-2 transition"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6">
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                {selectedNotification.msg}
                            </p>

                            <div className="bg-[#F8FAFC] rounded-lg p-4 border border-gray-100 mb-6 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500 font-semibold">Start Date:</span>
                                    <span className="text-gray-800 font-medium">{formatDate(selectedNotification.startDate).full}</span>
                                </div>
                                {selectedNotification.endDate && (
                                    <div className="flex justify-between text-sm border-t border-gray-200 pt-2">
                                        <span className="text-gray-500 font-semibold">End Date:</span>
                                        <span className="text-gray-800 font-medium">{formatDate(selectedNotification.endDate).full}</span>
                                    </div>
                                )}
                                {selectedNotification.groupName && (
                                    <div className="flex justify-between text-sm border-t border-gray-200 pt-2">
                                        <span className="text-gray-500 font-semibold">Department:</span>
                                        <span className="text-gray-800 font-medium">{selectedNotification.groupName}</span>
                                    </div>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-4 pt-2">
                                {selectedNotification.linkUrl && (
                                    <a
                                        href={selectedNotification.linkUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-1 bg-gradient-to-br from-[#3E7A4F] to-[#2E6B5E] hover:from-[#2E6B5E] hover:to-[#1e4a40] text-white text-center font-bold py-2 px-4 rounded-lg transition shadow-md"
                                    >
                                        Visit Link
                                    </a>
                                )}
                                {selectedNotification.instructionsUrl && (
                                    <a
                                        href={selectedNotification.instructionsUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-1 bg-[#F59E0B] hover:bg-[#D97706] text-white text-center font-bold py-2 px-4 rounded-lg transition shadow-md"
                                    >
                                        View Instructions
                                    </a>
                                )}
                                {!selectedNotification.linkUrl && !selectedNotification.instructionsUrl && (
                                    <button
                                        onClick={() => setSelectedNotification(null)}
                                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 text-center font-bold py-2 px-4 rounded-lg transition"
                                    >
                                        Close
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default NewsAnnouncements;
