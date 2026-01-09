import { useMemo, useState } from "react";
import { createQuiz } from "../api/quiz.api";

const emptyQuestion = () => ({
	question: "",
	options: ["", ""],
	correctAnswer: "",
});

export default function TeacherDashboard() {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [questions, setQuestions] = useState([emptyQuestion()]);

	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	const isValid = useMemo(() => {
		if (!title.trim()) return false;
		if (!Array.isArray(questions) || questions.length === 0) return false;

		for (const q of questions) {
			if (!q.question?.trim()) return false;
			const options = (q.options || []).map((o) => o.trim()).filter(Boolean);
			if (options.length < 2) return false;
			if (!q.correctAnswer?.trim()) return false;
			if (!options.includes(q.correctAnswer.trim())) return false;
		}
		return true;
	}, [title, questions]);

	const updateQuestion = (index, patch) => {
		setQuestions((prev) =>
			prev.map((q, i) => (i === index ? { ...q, ...patch } : q))
		);
	};

	const updateOption = (qIndex, optIndex, value) => {
		setQuestions((prev) =>
			prev.map((q, i) => {
				if (i !== qIndex) return q;
				const nextOptions = [...q.options];
				nextOptions[optIndex] = value;

				const next = { ...q, options: nextOptions };
				if (next.correctAnswer && next.correctAnswer === q.options[optIndex]) {
					next.correctAnswer = value;
				}
				return next;
			})
		);
	};

	const addQuestion = () => {
		setQuestions((prev) => [...prev, emptyQuestion()]);
	};

	const removeQuestion = (index) => {
		setQuestions((prev) => prev.filter((_, i) => i !== index));
	};

	const addOption = (qIndex) => {
		setQuestions((prev) =>
			prev.map((q, i) => (i === qIndex ? { ...q, options: [...q.options, ""] } : q))
		);
	};

	const removeOption = (qIndex, optIndex) => {
		setQuestions((prev) =>
			prev.map((q, i) => {
				if (i !== qIndex) return q;
				const nextOptions = q.options.filter((_, j) => j !== optIndex);
				const next = { ...q, options: nextOptions };
				if (next.correctAnswer && !nextOptions.includes(next.correctAnswer)) {
					next.correctAnswer = "";
				}
				return next;
			})
		);
	};

	const handleCreate = async (e) => {
		e.preventDefault();
		setError("");
		setSuccess("");

		if (!isValid) {
			setError(
				"Please fill title, questions, at least 2 options, and pick a correct answer."
			);
			return;
		}

		setSubmitting(true);
		try {
			const payload = {
				title: title.trim(),
				description: description.trim(),
				questions: questions.map((q) => ({
					question: q.question.trim(),
					options: q.options.map((o) => o.trim()).filter(Boolean),
					correctAnswer: q.correctAnswer.trim(),
				})),
			};

			const res = await createQuiz(payload);
			setSuccess(`Quiz created: ${res.data.title}`);
			setTitle("");
			setDescription("");
			setQuestions([emptyQuestion()]);
		} catch (e2) {
			setError(e2?.response?.data?.message || "Failed to create quiz");
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<div>
			<h2>Create a Quiz</h2>
			<p className="muted">Only teachers can create quizzes.</p>

			{error ? <p className="error">{error}</p> : null}
			{success ? <p className="success">{success}</p> : null}

			<form className="form-card" onSubmit={handleCreate}>
				<label className="field">
					<span>Title</span>
					<input
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						placeholder="e.g. JavaScript Basics"
					/>
				</label>

				<label className="field">
					<span>Description (optional)</span>
					<input
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						placeholder="Short description"
					/>
				</label>

				<div className="divider" />

				{questions.map((q, qIndex) => (
					<div key={qIndex} className="question-editor">
						<div className="question-header">
							<h4>Question {qIndex + 1}</h4>
							{questions.length > 1 ? (
								<button
									type="button"
									className="danger-outline"
									onClick={() => removeQuestion(qIndex)}
								>
									Remove
								</button>
							) : null}
						</div>

						<label className="field">
							<span>Question</span>
							<input
								value={q.question}
								onChange={(e) => updateQuestion(qIndex, { question: e.target.value })}
								placeholder="Type the question"
							/>
						</label>

						<div className="options-editor">
							<p className="muted">Options (select the correct one)</p>
							{q.options.map((opt, optIndex) => (
								<div key={optIndex} className="option-row">
									<input
										type="radio"
										name={`correct-${qIndex}`}
										checked={q.correctAnswer === opt && opt.trim() !== ""}
										onChange={() => updateQuestion(qIndex, { correctAnswer: opt })}
										disabled={!opt.trim()}
									/>

									<input
										className="option-input"
										value={opt}
										onChange={(e) => updateOption(qIndex, optIndex, e.target.value)}
										placeholder={`Option ${optIndex + 1}`}
									/>

									{q.options.length > 2 ? (
										<button
											type="button"
											className="danger-outline"
											onClick={() => removeOption(qIndex, optIndex)}
										>
											Delete
										</button>
									) : null}
								</div>
							))}

							<button type="button" className="secondary" onClick={() => addOption(qIndex)}>
								+ Add option
							</button>
						</div>
					</div>
				))}

				<button type="button" className="secondary" onClick={addQuestion}>
					+ Add question
				</button>

				<div className="quiz-actions">
					<button type="submit" disabled={submitting}>
						{submitting ? "Creating…" : "Create Quiz"}
					</button>
				</div>
			</form>
		</div>
	);
}

