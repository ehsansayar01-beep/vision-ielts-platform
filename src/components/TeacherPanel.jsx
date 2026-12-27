import React, { useState, useEffect, useCallback } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase.js";

const BAND_SCORE_OPTIONS = [
  "1.0", "1.5", "2.0", "2.5", "3.0", "3.5",
  "4.0", "4.5", "5.0", "5.5", "6.0", "6.5",
  "7.0", "7.5", "8.0", "8.5", "9.0"
];

function formatDate(isoString) {
  if (!isoString) return "";
  try {
    return new Date(isoString).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch (err) {
    return isoString;
  }
}

export default function TeacherPanel({
  authUser,
  userProfile,
  onProfileRefresh,
  onOpenAuth,
  onBackToLessons
}) {
  const [accessCode, setAccessCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [unlockError, setUnlockError] = useState("");

  const [submissions, setSubmissions] = useState([]);
  const [profilesById, setProfilesById] = useState({});
  const [loadingSubs, setLoadingSubs] = useState(false);
  const [loadError, setLoadError] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [activeTeacherTab, setActiveTeacherTab] = useState("submissions");

  // Students management tab state
  const [studentsList, setStudentsList] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [studentsError, setStudentsError] = useState("");
  const [studentSearch, setStudentSearch] = useState("");
  const [togglingAccessById, setTogglingAccessById] = useState({});
  const [accessNoticeById, setAccessNoticeById] = useState({});
  const [accessErrorById, setAccessErrorById] = useState({});

  // Per-submission review draft values & save status
  const [reviewEdits, setReviewEdits] = useState({});
  const [savingById, setSavingById] = useState({});
  const [saveMessageById, setSaveMessageById] = useState({});
  const [saveErrorById, setSaveErrorById] = useState({});

  const isTeacher = Boolean(userProfile && userProfile.role === "teacher");

  const fetchAllSubmissions = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase || !authUser || !isTeacher) return;

    setLoadingSubs(true);
    setLoadError("");

    try {
      const { data: subsData, error: subsErr } = await supabase
        .from("submissions")
        .select("*")
        .order("created_at", { ascending: false });

      if (subsErr) {
        setLoadError(subsErr.message || "Unable to load student submissions.");
        setSubmissions([]);
        setLoadingSubs(false);
        return;
      }

      const rows = Array.isArray(subsData) ? subsData : [];
      setSubmissions(rows);

      // Pre-populate review form inputs with saved values (only if not already edited)
      setReviewEdits((prev) => {
        const next = { ...prev };
        rows.forEach((row) => {
          const existingScore =
            row.band_score !== null && row.band_score !== undefined
              ? Number(row.band_score).toFixed(1)
              : "";
          const existingFeedback = row.teacher_feedback || "";
          if (!next[row.id]) {
            next[row.id] = {
              band_score: existingScore,
              teacher_feedback: existingFeedback
            };
          }
        });
        return next;
      });

      // Fetch matching student profiles (safe select("*") avoids missing-column errors)
      const uniqueUserIds = Array.from(
        new Set(rows.map((r) => r.user_id).filter(Boolean))
      );

      if (uniqueUserIds.length > 0) {
        const { data: profData } = await supabase
          .from("profiles")
          .select("*")
          .in("id", uniqueUserIds);

        if (Array.isArray(profData)) {
          const map = {};
          profData.forEach((p) => {
            if (p && p.id) {
              map[p.id] = p;
            }
          });
          setProfilesById(map);
        }
      }
    } catch (err) {
      setLoadError("Unable to load student submissions. Please try again.");
    } finally {
      setLoadingSubs(false);
    }
  }, [authUser, isTeacher]);

  const fetchAllStudents = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase || !authUser || !isTeacher) return;

    setLoadingStudents(true);
    setStudentsError("");

    try {
      let queryResult = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (queryResult.error && String(queryResult.error.message || "").toLowerCase().includes("created_at")) {
        queryResult = await supabase.from("profiles").select("*");
      }

      if (queryResult.error) {
        setStudentsError(queryResult.error.message || "Unable to load students list.");
        setStudentsList([]);
      } else {
        setStudentsList(Array.isArray(queryResult.data) ? queryResult.data : []);
      }
    } catch (err) {
      setStudentsError("Unable to load students list. Please try again.");
      setStudentsList([]);
    } finally {
      setLoadingStudents(false);
    }
  }, [authUser, isTeacher]);

  const handleToggleStudentAccess = async (student) => {
    if (!isSupabaseConfigured || !supabase || !student || !student.id) return;
    const nextPaid = !student.has_paid;

    setTogglingAccessById((prev) => ({ ...prev, [student.id]: true }));
    setAccessErrorById((prev) => ({ ...prev, [student.id]: "" }));
    setAccessNoticeById((prev) => ({ ...prev, [student.id]: "" }));

    try {
      const { error } = await supabase
        .from("profiles")
        .update({ has_paid: nextPaid })
        .eq("id", student.id);

      if (error) {
        setAccessErrorById((prev) => ({
          ...prev,
          [student.id]: error.message || "Unable to update student access."
        }));
      } else {
        setStudentsList((prev) =>
          prev.map((row) =>
            row.id === student.id ? { ...row, has_paid: nextPaid } : row
          )
        );
        setAccessNoticeById((prev) => ({
          ...prev,
          [student.id]: nextPaid ? "Full course access granted." : "Course access revoked."
        }));
        if (authUser && student.id === authUser.id && onProfileRefresh) {
          onProfileRefresh();
        }
      }
    } catch (err) {
      setAccessErrorById((prev) => ({
        ...prev,
        [student.id]: "Something went wrong while updating access."
      }));
    } finally {
      setTogglingAccessById((prev) => ({ ...prev, [student.id]: false }));
    }
  };

  useEffect(() => {
    if (isTeacher) {
      fetchAllSubmissions();
      fetchAllStudents();
    }
  }, [isTeacher, fetchAllSubmissions, fetchAllStudents]);

  const handleUnlockSubmit = async (e) => {
    e.preventDefault();
    setUnlockError("");

    if (!isSupabaseConfigured || !supabase) {
      setUnlockError("Supabase is not configured. Please check your environment variables.");
      return;
    }

    const trimmedCode = accessCode.trim();
    if (!trimmedCode) {
      setUnlockError("Please enter the Teacher Access Code.");
      return;
    }

    setUnlocking(true);
    try {
      const { data, error } = await supabase.rpc("unlock_teacher_role", {
        p_code: trimmedCode
      });

      if (error || data !== true) {
        setUnlockError("Invalid teacher access code. Please contact the course administrator.");
      } else {
        setAccessCode("");
        if (onProfileRefresh) {
          await onProfileRefresh();
        }
      }
    } catch (err) {
      setUnlockError("Invalid teacher access code. Please contact the course administrator.");
    } finally {
      setUnlocking(false);
    }
  };

  const handleEditChange = (subId, field, value) => {
    setReviewEdits((prev) => ({
      ...prev,
      [subId]: {
        ...(prev[subId] || { band_score: "", teacher_feedback: "" }),
        [field]: value
      }
    }));
    if (saveMessageById[subId]) {
      setSaveMessageById((prev) => ({ ...prev, [subId]: "" }));
    }
    if (saveErrorById[subId]) {
      setSaveErrorById((prev) => ({ ...prev, [subId]: "" }));
    }
  };

  const handleSaveReview = async (sub) => {
    if (!isSupabaseConfigured || !supabase) return;

    const currentEdit = reviewEdits[sub.id] || {
      band_score:
        sub.band_score !== null && sub.band_score !== undefined
          ? Number(sub.band_score).toFixed(1)
          : "",
      teacher_feedback: sub.teacher_feedback || ""
    };

    const scoreNum =
      currentEdit.band_score !== "" ? parseFloat(currentEdit.band_score) : null;
    const feedbackText = (currentEdit.teacher_feedback || "").trim();

    if (scoreNum === null && !feedbackText) {
      setSaveErrorById((prev) => ({
        ...prev,
        [sub.id]: "Please select a Band Score or enter Teacher Feedback before saving."
      }));
      return;
    }

    setSavingById((prev) => ({ ...prev, [sub.id]: true }));
    setSaveErrorById((prev) => ({ ...prev, [sub.id]: "" }));
    setSaveMessageById((prev) => ({ ...prev, [sub.id]: "" }));

    try {
      const { error } = await supabase
        .from("submissions")
        .update({
          band_score: scoreNum,
          teacher_feedback: feedbackText,
          status: "reviewed"
        })
        .eq("id", sub.id);

      if (error) {
        setSaveErrorById((prev) => ({
          ...prev,
          [sub.id]: error.message || "Unable to save review. Please try again."
        }));
      } else {
        setSaveMessageById((prev) => ({
          ...prev,
          [sub.id]: "Review saved and marked as Reviewed."
        }));
        await fetchAllSubmissions();
      }
    } catch (err) {
      setSaveErrorById((prev) => ({
        ...prev,
        [sub.id]: "Something went wrong while saving your review. Please try again."
      }));
    } finally {
      setSavingById((prev) => ({ ...prev, [sub.id]: false }));
    }
  };

  // Not signed in guard
  if (!authUser) {
    return (
      <div className="bg-white border border-gray-200/80 rounded-2xl p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto text-lg font-bold">
          TP
        </div>
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-slate-900">Sign In Required</h1>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Please sign in to your account to access the Teacher Panel and review student submissions.
          </p>
        </div>
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition shadow-sm"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={onBackToLessons}
            className="px-4 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 text-slate-600 text-xs font-medium rounded-xl transition"
          >
            Back to Lessons
          </button>
        </div>
      </div>
    );
  }

  // Signed in, but not yet teacher role — Access Code Unlock Gate
  if (!isTeacher) {
    return (
      <div className="max-w-lg mx-auto bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1.5 border-b border-gray-100 pb-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-200/70 px-2.5 py-0.5 rounded-full">
            Protected Area
          </span>
          <h1 className="text-xl font-bold text-slate-900 pt-1">
            Teacher Access Required
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            Enter your Teacher Access Code to unlock the grading dashboard and review student submissions.
          </p>
        </div>

        <form onSubmit={handleUnlockSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="teacher-access-code"
              className="text-xs font-semibold text-slate-700 block"
            >
              Teacher Access Code
            </label>
            <div className="relative">
              <input
                id="teacher-access-code"
                type={showCode ? "text" : "password"}
                value={accessCode}
                onChange={(e) => {
                  setAccessCode(e.target.value);
                  if (unlockError) setUnlockError("");
                }}
                placeholder="Enter your teacher access code"
                autoComplete="off"
                className="w-full text-sm px-3.5 py-2.5 pr-16 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white"
              />
              <button
                type="button"
                onClick={() => setShowCode((s) => !s)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-medium text-slate-500 hover:text-slate-800 px-2 py-1 rounded-md"
              >
                {showCode ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {unlockError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3 leading-relaxed">
              {unlockError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={unlocking}
              className="w-full sm:flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-xl transition shadow-sm"
            >
              {unlocking ? "Verifying Code..." : "Unlock Teacher Panel"}
            </button>
            <button
              type="button"
              onClick={onBackToLessons}
              className="w-full sm:w-auto px-4 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 text-slate-600 text-xs font-medium rounded-xl transition"
            >
              Back to Lessons
            </button>
          </div>
        </form>
      </div>
    );
  }

  // Counts & Filtered list
  const pendingCount = submissions.filter(
    (s) => !s.status || s.status.toLowerCase() !== "reviewed"
  ).length;
  const reviewedCount = submissions.filter(
    (s) => s.status && s.status.toLowerCase() === "reviewed"
  ).length;

  const filteredSubmissions = submissions.filter((sub) => {
    const subStatus =
      sub.status && sub.status.toLowerCase() === "reviewed"
        ? "reviewed"
        : "pending";
    const subCourse = (sub.course || "").toLowerCase();

    if (statusFilter !== "all" && subStatus !== statusFilter) return false;
    if (courseFilter !== "all" && subCourse !== courseFilter) return false;
    return true;
  });

  const paidStudentsCount = studentsList.filter(
    (st) => st.has_paid === true || st.role === "teacher"
  ).length;

  const filteredStudents = studentsList.filter((st) => {
    const q = studentSearch.trim().toLowerCase();
    if (!q) return true;
    const nameStr = (st.full_name || "").toLowerCase();
    const emailStr = (st.email || "").toLowerCase();
    const idStr = (st.id || "").toLowerCase();
    return nameStr.includes(q) || emailStr.includes(q) || idStr.includes(q);
  });

  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200/60">
              Teacher Dashboard
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-[11px] text-slate-500">
              {activeTeacherTab === "submissions"
                ? `${submissions.length} total • ${pendingCount} pending • ${reviewedCount} reviewed`
                : `${studentsList.length} users • ${paidStudentsCount} with full access`}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {activeTeacherTab === "submissions" ? "Student Submissions" : "Students & Course Access"}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={activeTeacherTab === "submissions" ? fetchAllSubmissions : fetchAllStudents}
            disabled={activeTeacherTab === "submissions" ? loadingSubs : loadingStudents}
            className="px-3.5 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-slate-700 text-xs font-medium rounded-xl transition disabled:opacity-50"
          >
            {(activeTeacherTab === "submissions" ? loadingSubs : loadingStudents)
              ? "Refreshing..."
              : "↺ Refresh"}
          </button>
          <button
            type="button"
            onClick={onBackToLessons}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-xl transition"
          >
            ← Back to Lessons
          </button>
        </div>
      </div>

      {/* Main Teacher Section Tabs: Submissions | Students */}
      <div className="border-b border-gray-200">
        <div className="flex gap-8">
          <button
            type="button"
            onClick={() => setActiveTeacherTab("submissions")}
            className={`pb-3 text-sm font-medium transition relative ${
              activeTeacherTab === "submissions"
                ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 -mb-px"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Submissions ({submissions.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTeacherTab("students")}
            className={`pb-3 text-sm font-medium transition relative ${
              activeTeacherTab === "students"
                ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 -mb-px"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Students ({studentsList.length})
          </button>
        </div>
      </div>

      {activeTeacherTab === "submissions" && (
      <div className="space-y-6">
      {/* Filters Bar */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-xl border border-gray-200/70 self-start">
          {[
            { id: "all", label: `All (${submissions.length})` },
            { id: "pending", label: `Pending (${pendingCount})` },
            { id: "reviewed", label: `Reviewed (${reviewedCount})` }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                statusFilter === tab.id
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Course Filter Pills */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <span className="text-[11px] font-medium text-slate-400 mr-1">Course:</span>
          {[
            { id: "all", label: "All" },
            { id: "writing", label: "Writing" },
            { id: "speaking", label: "Speaking" }
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCourseFilter(c.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition ${
                courseFilter === c.id
                  ? "bg-indigo-50 text-indigo-700 border-indigo-200 font-semibold"
                  : "bg-white text-slate-600 border-gray-200 hover:bg-gray-50"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {loadError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
          {loadError}
        </div>
      )}

      {/* Submissions List */}
      {loadingSubs && submissions.length === 0 ? (
        <div className="bg-white border border-gray-200/80 rounded-2xl p-8 text-center text-sm text-slate-500">
          Loading student submissions...
        </div>
      ) : filteredSubmissions.length === 0 ? (
        <div className="bg-white border border-gray-200/80 rounded-2xl p-8 text-center space-y-1">
          <p className="text-sm font-semibold text-slate-800">No submissions match your filters</p>
          <p className="text-xs text-slate-400">
            Student essays and speaking responses will appear here as soon as they are submitted.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSubmissions.map((sub) => {
            const prof = profilesById[sub.user_id] || null;
            const studentName =
              (prof && prof.full_name) ||
              (prof && prof.email) ||
              (sub.user_id ? `Student (${String(sub.user_id).slice(0, 8)})` : "Student");
            const studentEmail = prof && prof.email && prof.full_name ? prof.email : "";
            const isReviewed = Boolean(sub.status && sub.status.toLowerCase() === "reviewed");
            const courseLabel =
              sub.course && sub.course.toLowerCase() === "speaking" ? "Speaking" : "Writing";

            const editState = reviewEdits[sub.id] || {
              band_score:
                sub.band_score !== null && sub.band_score !== undefined
                  ? Number(sub.band_score).toFixed(1)
                  : "",
              teacher_feedback: sub.teacher_feedback || ""
            };

            return (
              <div
                key={sub.id}
                className="bg-white border border-gray-200/80 rounded-2xl p-6 space-y-4"
              >
                {/* Submission Meta Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        {studentName}
                      </span>
                      {studentEmail && (
                        <span className="text-xs text-slate-400">({studentEmail})</span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/60 px-2 py-0.5 rounded-md">
                        {courseLabel}
                      </span>
                      <span className="font-semibold text-slate-700">
                        Lesson {sub.lesson_number}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span>{formatDate(sub.created_at)}</span>
                      {sub.word_count !== null && sub.word_count !== undefined && (
                        <span>
                          <span className="text-slate-300 mr-2">•</span>
                          <span className="font-mono text-slate-600">{sub.word_count} words</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full border shrink-0 ${
                      isReviewed
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-amber-50 text-amber-800 border-amber-200"
                    }`}
                  >
                    {isReviewed ? "Reviewed" : "Pending"}
                  </span>
                </div>

                {/* Audio Player if Speaking audio_url exists */}
                {sub.audio_url && (
                  <div className="bg-indigo-50/50 border border-indigo-200/70 rounded-xl p-4 space-y-2">
                    <span className="text-xs font-semibold text-slate-800 block">
                      Submitted Audio Recording
                    </span>
                    <audio controls src={sub.audio_url} className="w-full h-10">
                      Your browser does not support audio playback.
                    </audio>
                  </div>
                )}

                {/* Full Essay / Text Content */}
                {sub.content && (
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                      Student Response
                    </span>
                    <div className="bg-gray-50 border border-gray-200/80 rounded-xl p-4 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                      {sub.content}
                    </div>
                  </div>
                )}

                {/* Grading & Feedback Form */}
                <div className="bg-slate-50/80 border border-gray-200/80 rounded-xl p-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor={`band-score-${sub.id}`}
                        className="text-xs font-semibold text-slate-700 block"
                      >
                        Band Score (1.0 – 9.0)
                      </label>
                      <select
                        id={`band-score-${sub.id}`}
                        value={editState.band_score}
                        onChange={(e) =>
                          handleEditChange(sub.id, "band_score", e.target.value)
                        }
                        className="w-full text-sm px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                      >
                        <option value="">Select Band Score</option>
                        {BAND_SCORE_OPTIONS.map((val) => (
                          <option key={val} value={val}>
                            Band {val}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2 space-y-1.5">
                      <label
                        htmlFor={`teacher-feedback-${sub.id}`}
                        className="text-xs font-semibold text-slate-700 block"
                      >
                        Teacher Feedback
                      </label>
                      <textarea
                        id={`teacher-feedback-${sub.id}`}
                        rows="3"
                        value={editState.teacher_feedback}
                        onChange={(e) =>
                          handleEditChange(sub.id, "teacher_feedback", e.target.value)
                        }
                        placeholder="Write constructive feedback on Task Achievement, Coherence, Vocabulary, and Grammar..."
                        className="w-full text-sm p-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 resize-y"
                      />
                    </div>
                  </div>

                  {saveErrorById[sub.id] && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-3.5 py-2.5">
                      {saveErrorById[sub.id]}
                    </div>
                  )}

                  {saveMessageById[sub.id] && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl px-3.5 py-2.5 flex items-center gap-1.5">
                      <span>✓</span>
                      <span>{saveMessageById[sub.id]}</span>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={!!savingById[sub.id]}
                      onClick={() => handleSaveReview(sub)}
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-xl transition shadow-sm"
                    >
                      {savingById[sub.id] ? "Saving..." : "Save Review"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      </div>
      )}

      {/* ── STUDENTS ACCESS MANAGEMENT TAB ── */}
      {activeTeacherTab === "students" && (
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <input
              type="text"
              value={studentSearch}
              onChange={(e) => setStudentSearch(e.target.value)}
              placeholder="Search students by name or email..."
              className="w-full sm:max-w-md text-sm px-3.5 py-2 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
            <span className="text-xs text-slate-500 shrink-0">
              Showing <span className="font-semibold text-slate-800">{filteredStudents.length}</span> of {studentsList.length}
            </span>
          </div>

          {studentsError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
              {studentsError}
            </div>
          )}

          {loadingStudents && studentsList.length === 0 ? (
            <div className="bg-white border border-gray-200/80 rounded-2xl p-8 text-center text-sm text-slate-500">
              Loading students...
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="bg-white border border-gray-200/80 rounded-2xl p-8 text-center space-y-1">
              <p className="text-sm font-semibold text-slate-800">No students found</p>
              <p className="text-xs text-slate-400">
                Try a different search term or click Refresh to reload the student list.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredStudents.map((st) => {
                const isTeacherRow = st.role === "teacher";
                const isPaid = st.has_paid === true;
                const isBusy = !!togglingAccessById[st.id];
                const displayName = st.full_name || st.email || `Student (${String(st.id).slice(0, 8)})`;

                return (
                  <div
                    key={st.id}
                    className="bg-white border border-gray-200/80 rounded-2xl p-4 sm:p-5 space-y-2.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-slate-900 truncate">
                            {displayName}
                          </span>
                          <span
                            className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                              isTeacherRow
                                ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                                : "bg-gray-100 text-slate-600 border-gray-200"
                            }`}
                          >
                            {isTeacherRow ? "Teacher" : "Student"}
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
                              isPaid || isTeacherRow
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-amber-50 text-amber-800 border-amber-200"
                            }`}
                          >
                            {isPaid || isTeacherRow ? "Full Access" : "Free Lesson 1 Only"}
                          </span>
                        </div>
                        {st.email && (
                          <p className="text-xs text-slate-500 truncate">{st.email}</p>
                        )}
                      </div>

                      <div className="shrink-0">
                        {isTeacherRow ? (
                          <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200/60">
                            Teacher Access
                          </span>
                        ) : isPaid ? (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleToggleStudentAccess(st)}
                            className="w-full sm:w-auto px-4 py-2 bg-white hover:bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-xl transition disabled:opacity-50"
                          >
                            {isBusy ? "Updating..." : "Revoke Access"}
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleToggleStudentAccess(st)}
                            className="w-full sm:w-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition shadow-xs disabled:opacity-50"
                          >
                            {isBusy ? "Updating..." : "Grant Access"}
                          </button>
                        )}
                      </div>
                    </div>

                    {accessErrorById[st.id] && (
                      <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-3.5 py-2">
                        {accessErrorById[st.id]}
                      </div>
                    )}

                    {accessNoticeById[st.id] && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl px-3.5 py-2">
                        ✓ {accessNoticeById[st.id]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
