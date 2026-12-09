(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "5f184ec9-2215-4804-91ef-c096136a0d95", e._sentryDebugIdIdentifier = "sentry-dbid-5f184ec9-2215-4804-91ef-c096136a0d95");
	} catch {}
})();
import { AnimatedNumber as e, BATCH_DELETE_TEXT as t, BC as n, BoardTabs as r, Button as i, ButtonLink as a, CLEANUP_ENTRY as o, CLEANUP_ENTRY_GRID as s, CLEANUP_HASH_REDIRECTS as c, CLEANUP_TOOLS as l, Chip as u, ColumnFilterAvatar as d, CountBadge as f, DIRECTORY_TEMPLATE_ERROR as p, DUPLICATES_KEY as m, DataTable as h, DeleteIcon as g, EmptyState as _, Fieldset as v, FieldsetTitle as y, IDLE_REPAIR as b, IconButton as ee, ImageWithFallback as x, IndexSearch as S, Input as C, JUNK_KEY as w, LEGACY_AVATAR_IMG as T, LINKS_KEY as te, LINK_CHECK_KEY as E, LINK_KINDS as ne, LINK_PRUNE_KEY as re, LOC as D, LibraryLabel as O, LibraryProcessingCard as k, M6 as A, MEDIA_REPAIR_KEY as j, MEDIA_REPAIR_URL as M, MEDIA_SOURCES_KEY as ie, MEDIA_SOURCE_ICONS as ae, Note as N, ORGANIZE_KEY as P, ORGANIZE_PARAMETER_HINT as oe, ORGANIZE_SCOPE_HINT as se, ORGANIZE_TEXT as F, ORPHAN_RECORDS_KEY as ce, ORPHAN_RECORDS_TEXT as le, PERFORMER_DELETE_KEY as I, Progress as ue, QUALITY_GOALS_KEY as de, QueryErrorNote as L, RECORD_LABELS as fe, REPAIR_CARD_TEXT as pe, REPAIR_LIBRARIES_KEY as R, RESOURCE_APPLY_KEY as z, RESOURCE_SCAN_KEY as B, RESOURCE_SYNC_TEXT as me, REVIEW_COUNTS_KEY as V, SOURCE_LABELS as he, STAT_STRIP_FIVE as ge, SectionHeading as _e, Select as ve, SelectItem as ye, SiteMark as be, SourceLabel as xe, SourceMark as Se, StatButton as Ce, StatusLabel as we, TRASH_KEY as Te, TaskProgress as Ee, Wt as De, Yt as H, _8 as Oe, __toESM as U, activityKind as ke, apiSend as Ae, applyConfirmText as je, applyLeftovers as Me, applyPlanText as Ne, applyText as Pe, attachOrphan as Fe, baseName as Ie, busyProps as W, candidateText as Le, cardClass as Re, checkLine as ze, cleanupToolSkeletonHtml as Be, codedText as Ve, confirmModal as He, cx as Ue, dZ as We, deletePerformerVideos as Ge, entityDisplayName as Ke, entityFaceImg as qe, entityPath as Je, errorMessage as G, esc as Ye, fetchDeletePerformers as Xe, fetchDeletePlan as Ze, fetchDuplicates as Qe, fetchJunkSummary as $e, fetchLinkCheck as et, fetchLinkPrune as tt, fetchLinkStats as nt, fetchMediaRepair as rt, fetchMediaSources as it, fetchOrganize as at, fetchOrganizeExample as ot, fetchOrphanRecords as st, fetchQualityGoals as ct, fetchRepairLibraries as lt, fetchResourceApply as ut, fetchResourceScan as dt, fetchReviewCounts as ft, fetchTrashSummary as pt, firstGrapheme as mt, fmtSize as ht, hasChanges as gt, hasResourceRoots as _t, hs as vt, jobText as K, junkBreakdown as yt, ks as bt, linkLabel as xt, m7 as St, missingToolText as Ct, organizeOutcome as wt, peachHistory$1 as Tt, pickOrganizeFolder as Et, planSummary as Dt, previewOrganize as Ot, pruneText as kt, purgeCount as At, purgeOrphan as jt, queryClient as q, recordsText as Mt, rememberTemplates as Nt, require_jsx_runtime as Pt, require_react as Ft, reviewSummary as It, runBulkAction as Lt, scanLine as Rt, serverLabel as zt, sourceMeta as Bt, spriteGlyph as J, stageText as Vt, startLinkCheck as Ht, startLinkPrune as Ut, startOrganize as Wt, startResourceApply as Gt, startResourceScan as Kt, statusLine as qt, t as Y, useAction as Jt, useBackgroundJob as Yt, useEntityNames as Xt, useMutation as Zt, useOrderedLibraries as Qt, useQuery as X, withOrganizeJob as $t, writeClipboardText as en, xm as tn } from "./peach-app.js";
import { Page as nn } from "./peach-app.page-QAncjzM1.js";
import { SnapshotStat as Z } from "./peach-app.snapshot-stat-DUcHhH00.js";
import { ErrorExcerpt as rn } from "./peach-app.error-excerpt-B9W5QtRH.js";
import { FolderSearchIcon as an } from "./peach-app.folder-rows-DnYZvEtf.js";
import { ConnectionStatus as on } from "./peach-app.connection-status-C8hVIgjG.js";
// src/react/data-cleanup/cleanup-entry-card.tsx
var Q = /* @__PURE__ */ U(Ft(), 1), $ = Pt(), sn = J("chevron-right");
function cn({ label: e, icon: t, summary: n, detail: r, state: i, attributes: a, onOpen: s }) {
	return /* @__PURE__ */ (0, $.jsxs)("button", {
		type: "button",
		...a,
		className: o.face,
		onClick: s,
		"data-entry-state": i,
		"aria-busy": i === "loading" || void 0,
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				"aria-hidden": !0,
				className: o.icon,
				children: /* @__PURE__ */ (0, $.jsx)(t, {
					"aria-hidden": !0,
					className: "size-5"
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("span", {
				className: o.body,
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: o.title,
						children: e
					}),
					i === "error" ? /* @__PURE__ */ (0, $.jsx)(we, {
						tone: "error",
						className: "self-start",
						children: n
					}) : /* @__PURE__ */ (0, $.jsx)("span", {
						className: o.summary,
						children: n
					}),
					r ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: o.detail,
						children: r
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)(sn, {
				"aria-hidden": !0,
				className: o.arrow
			})
		]
	});
}
// src/react/media-repair/media-repair-card.tsx
var ln = (e) => ae[e] || e, un = (e) => q.setQueryData(j, e);
function dn({ toast: e = () => {} }) {
	let t = Yt({
		queryKey: j,
		queryFn: ({ signal: e }) => rt(e),
		start: (e) => Ae(M, {
			library: e,
			restart: !0
		}),
		onFinish: (t) => {
			t.status === "complete" && !t.failed && !t.missing_tool && e(t.repaired ? Y("cleanup:mediaRepair.repaired", { count: t.repaired }) : Y("cleanup:mediaRepair.nothingToRepair"));
		}
	}), n = X({
		queryKey: R,
		queryFn: ({ signal: e }) => lt(e)
	}), [r, a] = (0, Q.useState)(""), o = Jt(), s = t.job ?? b, c = Qt(n.data ?? [], (e) => e.id), l = s.status === "running", u = c.find((e) => e.id === (l ? s.library : r)) ?? c.find((e) => e.id === s.library) ?? c[0], d = () => {
		u && He({
			title: Y("cleanup:mediaRepair.confirmTitle", { name: u.name }),
			body: [Y("cleanup:mediaRepair.body"), ...u.metered ? [Y("cleanup:mediaRepair.meteredWarning")] : []].join(Y("cleanup:shared.sentenceGap")),
			confirmLabel: Y("cleanup:mediaRepair.confirm"),
			onConfirm: async () => {
				await t.start.mutateAsync(u.id);
			}
		});
	}, f = () => void o.run("stop", (e) => Ae(M, { stop: !0 }, "POST", e), un), p = t.outcome, m = qt(l ? s : p ?? b), h = o.error || K(p, "error") || (t.query.error ? Y("cleanup:mediaRepair.statusUnavailable") : "");
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, $.jsx)(v, {
			layout: "split",
			label: Y("cleanup:tools.mediaRepair"),
			footer: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(ve, {
				"aria-label": Y("cleanup:mediaRepair.library"),
				prefix: Y("cleanup:mediaRepair.library"),
				className: "w-48",
				selectedKey: u?.id ?? null,
				isDisabled: l || !c.length,
				"aria-busy": n.isPending || void 0,
				onSelectionChange: (e) => {
					e !== null && a(String(e));
				},
				children: c.map((e) => /* @__PURE__ */ (0, $.jsx)(ye, {
					id: e.id,
					textValue: e.name,
					children: /* @__PURE__ */ (0, $.jsx)(O, { library: {
						id: e.id,
						name: e.name,
						icon: ln(e.icon)
					} })
				}, e.id))
			}), l ? /* @__PURE__ */ (0, $.jsx)(i, {
				onClick: f,
				...W(o.busy === "stop"),
				children: Y("cleanup:shared.stop")
			}) : /* @__PURE__ */ (0, $.jsx)(i, {
				onClick: d,
				disabled: !u,
				children: Y("cleanup:mediaRepair.start")
			})] }),
			children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsx)(y, { children: Y("cleanup:tools.mediaRepair") }),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: pe
					}),
					l && s.total ? /* @__PURE__ */ (0, $.jsx)(ue, {
						label: Y("cleanup:mediaRepair.progress"),
						value: s.checked,
						max: s.total
					}) : null,
					m ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "status",
						className: "text-caption-1-regular text-text-secondary",
						children: m
					}) : null
				]
			})
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			"aria-live": "polite",
			className: "flex flex-col gap-4 empty:hidden",
			children: [
				p?.status === "complete" && p.missing_tool ? /* @__PURE__ */ (0, $.jsx)(N, {
					tone: "warning",
					title: Y("cleanup:mediaRepair.missingTool"),
					action: /* @__PURE__ */ (0, $.jsx)(i, {
						variant: "ghost",
						size: "small",
						onClick: t.dismiss,
						children: Y("cleanup:mediaRepair.dismiss")
					}),
					children: Ct(p)
				}) : null,
				n.isError ? /* @__PURE__ */ (0, $.jsx)(L, {
					titleKey: "cleanup:mediaRepair.librariesUnavailable",
					query: n
				}) : null,
				h ? /* @__PURE__ */ (0, $.jsx)(N, {
					tone: "error",
					children: h
				}) : null
			]
		})]
	});
}
// src/react/data-cleanup/link-check-icon.tsx
function fn({ className: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("svg", {
		"aria-hidden": !0,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: e,
		"data-link-check-icon": "",
		children: [
			/* @__PURE__ */ (0, $.jsx)("path", { d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71" }),
			/* @__PURE__ */ (0, $.jsx)("path", { d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71" }),
			/* @__PURE__ */ (0, $.jsxs)("g", {
				"data-link-check-rays": "",
				children: [
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M8 2v3" }),
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M2 8h3" }),
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M16 19v3" }),
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M19 16h3" })
				]
			})
		]
	});
}
// src/react/data-cleanup/link-manager.tsx
var pn = J("rotate-cw"), mn = Y("cleanup:links.goneHint"), hn = Y("cleanup:links.unclearHint"), gn = Y("cleanup:links.pruneHint"), _n = (e) => Number(e || 0).toLocaleString();
function vn({ title: e, items: t, hint: r, picked: i, onPick: a, actions: o, controls: s, retry: c, retrying: l, footer: u, confirmed: f = !1 }) {
	if (!t.length) return null;
	let p = [
		{
			id: "entity",
			label: Y("cleanup:links.columnEntry"),
			width: 180,
			min: 128,
			value: (e) => e.entity,
			filter: {
				values: (e) => e.entity,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(d, {
					person: {
						...t.face,
						id: t.entity_id,
						name: e
					},
					kind: t.entity_kind,
					markId: t.entity_kind === "studio" || t.entity_kind === "agency" ? t.id : null
				}) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("a", {
				className: "flex min-w-24 items-center gap-2 text-text-secondary hover:text-text-primary",
				"data-inline-action": e.entity_id && e.entity_kind ? "" : void 0,
				href: e.entity_id && e.entity_kind ? Je(e.entity_kind, e.entity, e.entity_id) : void 0,
				"data-link-identity": "",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					"data-link-avatar": "",
					className: Ue("relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-primary", T),
					"aria-hidden": !0,
					dangerouslySetInnerHTML: { __html: `<span>${Ye(mt(e.entity))}</span>` + qe({
						kind: e.entity_kind,
						id: e.entity_id,
						hasImage: e.face?.has_image,
						version: e.face?.image_version,
						focus: e.face?.avatar_focus,
						thumb: !0,
						mark: e.entity_kind === "studio" || e.entity_kind === "agency" ? e.id : null
					}) }
				}), /* @__PURE__ */ (0, $.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: e.entity
				})]
			})
		},
		{
			id: "kind",
			label: Y("cleanup:shared.type"),
			width: 128,
			value: (e) => ne[e.link_kind] || e.link_kind,
			filter: {
				values: (e) => e.link_kind,
				option: (e) => ({ label: ne[e] || e })
			},
			render: (e) => ne[e.link_kind] || e.link_kind
		},
		{
			id: "label",
			label: Y("cleanup:links.columnName"),
			min: 128,
			value: (e) => xt(e.label),
			filter: {
				values: (e) => xt(e.label) || new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(be, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				className: "flex min-w-24 items-center gap-2",
				"data-link-name": "",
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: xt(e.label) || new URL(e.url).hostname
				})
			})
		},
		{
			id: "note",
			label: Y("cleanup:links.columnResult"),
			width: 320,
			min: 192,
			value: (e) => e.note,
			filter: { values: (e) => zt(e.note_code ?? "", e.note, e.note_params) },
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "min-w-0 w-full",
				"data-link-result": f ? "gone" : "unclear",
				children: [/^(?:HTTP\s+)?[1-5]\d{2}$/.test(e.note.trim()) ? /* @__PURE__ */ (0, $.jsx)(we, {
					tone: f || /^(?:HTTP\s+)?5\d{2}$/.test(e.note.trim()) ? "error" : "warning",
					"data-link-code": "",
					children: e.note.trim()
				}) : /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col items-start gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(we, {
						tone: f ? "error" : "warning",
						children: Y(f ? "cleanup:links.dead" : "cleanup:links.inconclusive")
					}), /* @__PURE__ */ (0, $.jsx)(rn, {
						text: zt(e.note_code ?? "", e.note, e.note_params),
						className: "tabular-nums text-text-secondary"
					})]
				}), !f && e.temporary && e.attempts ? /* @__PURE__ */ (0, $.jsx)("span", {
					"data-link-rechecked": "",
					className: "mt-1 block text-body-2-regular text-text-secondary",
					children: Y("cleanup:links.rechecked", { count: e.attempts })
				}) : null]
			})
		},
		{
			id: "url",
			label: Y("cleanup:links.columnUrl"),
			width: 360,
			min: 180,
			value: (e) => e.url,
			filter: {
				values: (e) => new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(be, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("a", {
				href: e.url,
				target: "_blank",
				rel: "noopener noreferrer",
				title: e.url,
				"data-link-address": "",
				className: "flex min-w-0 items-center gap-1 text-text-secondary hover:text-text-primary",
				children: [
					/* @__PURE__ */ (0, $.jsx)(be, { linkId: e.id }),
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-middle-truncate": !0,
						"data-external-link-label": "",
						className: "min-w-0 truncate",
						children: e.url
					}),
					/* @__PURE__ */ (0, $.jsx)(De, {
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: "min-w-0",
		"data-link-results": f ? "gone" : "unclear",
		children: /* @__PURE__ */ (0, $.jsx)(h, {
			preferenceId: f ? "links-dead" : "links-unreached",
			label: e,
			items: t,
			columns: p,
			rowId: (e) => String(e.id),
			searchText: (e) => [
				e.entity,
				xt(e.label),
				e.url
			].join(" "),
			description: r,
			unit: Y("cleanup:links.unit"),
			footerActions: u,
			rowLabel: (e) => Y("cleanup:links.rowLabel", {
				entity: e.entity,
				link: xt(e.label) || e.url
			}),
			selected: i.map(String),
			onSelected: (e) => a(e.map(Number)),
			contextOperations: (e) => [{
				id: "copy",
				label: Y("cleanup:links.copyLink"),
				icon: n,
				run: () => en(e.url)
			}, ...c ? [{
				id: "retry",
				label: Y("manage:shared.retryNow"),
				icon: We,
				disabled: l,
				run: () => c(e.id)
			}] : []],
			actions: (e) => o?.(e) ?? [],
			controls: () => s
		})
	});
}
function yn() {
	let t = X({
		queryKey: te,
		queryFn: ({ signal: e }) => nt(e)
	}), [n, o] = (0, Q.useState)(null), [s, c] = (0, Q.useState)([]), [l, d] = (0, Q.useState)([]), p = Yt({
		queryKey: re,
		queryFn: ({ signal: e }) => tt(e),
		start: Ut,
		onFinish: () => {
			q.invalidateQueries({
				queryKey: te,
				exact: !0
			}), q.invalidateQueries({
				queryKey: E,
				exact: !0
			});
		}
	}), m = Yt({
		queryKey: E,
		queryFn: ({ signal: e }) => et(e),
		start: Ht,
		onStarted: () => {
			p.dismiss(), c([]), d([]);
		}
	}), h = m.job, v = h?.check_id ?? "";
	(0, Q.useEffect)(() => {
		c([]), d([]), o(null);
	}, [v]);
	let y = m.running || m.start.isPending, b = p.running || p.start.isPending, ee = p.running ? p.job : void 0, x = !!m.job && !!p.job, S = h?.status === "complete", C = h?.gone ?? [], w = h?.unclear ?? [], T = n ?? (C.length ? "gone" : "unclear"), D = S ? w : [], O = D.filter((e) => s.includes(e.id)).map((e) => e.id), k = t.data, A = (k?.top_hosts ?? []).slice(0, 3), j = (e) => {
		!x || y || b || e && !e.length || m.start.mutate(e ? {
			retry: e,
			checkId: v
		} : {});
	}, M = (e, t = !1) => ({
		key: t ? "prune-all" : "prune",
		label: e,
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: Y("cleanup:links.deleteDead"),
			danger: !0,
			body: Y("cleanup:links.deleteDeadBody", { count: e.length })
		}),
		run: async (e) => {
			await p.start.mutateAsync({
				checkId: v,
				ids: t ? void 0 : e.map((e) => e.id)
			});
		},
		receipt: () => ""
	}), ie = { receipt: () => {} }, ae = () => {
		x && !y && !b && C.length && Lt(M(Y("cleanup:links.deleteDead"), !0), C, ie);
	}, P = b || p.start.isError ? null : p.outcome, oe = m.start.error ?? p.start.error, se = null, F = null;
	if (P?.status === "failed") F = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:links.pruneIncomplete"),
		action: /* @__PURE__ */ (0, $.jsx)(a, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(P, "error") || Y("cleanup:links.checkTaskLog")
	});
	else if (P && !C.length && !w.length) F = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "success",
		title: Y("cleanup:links.pruneDone"),
		children: kt(P)
	});
	else if (oe) F = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:links.checkFailed"),
		children: G(oe)
	});
	else if (m.query.isError) F = /* @__PURE__ */ (0, $.jsx)(L, {
		titleKey: "cleanup:links.checkStatusFailed",
		query: m.query
	});
	else if (h?.status === "failed") F = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:links.checkFailed"),
		action: /* @__PURE__ */ (0, $.jsx)(a, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(h, "error") || Y("cleanup:links.checkTaskLog")
	});
	else if (h && h.status !== "idle") {
		let t = ze(h);
		se = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [h.status === "running" ? /* @__PURE__ */ (0, $.jsx)(Ee, {
			embedded: !0,
			kind: ke("link-check"),
			label: t,
			labelContent: h.total ? /* @__PURE__ */ (0, $.jsx)(e, { value: t }) : t,
			value: Math.min(h.checked || 0, h.total || 0),
			total: h.total
		}) : null, b ? /* @__PURE__ */ (0, $.jsx)(Ee, {
			embedded: !0,
			kind: ke("link-prune"),
			label: K(ee) || Y("cleanup:links.pruning"),
			value: ee?.checked,
			total: ee?.total
		}) : null] });
		let n = Y("cleanup:links.retrySelected", { count: O.length });
		F = S || C.length || w.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-3",
			children: [P?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(N, {
				tone: "success",
				title: Y("cleanup:links.pruneDone"),
				children: kt(P)
			}) : null, C.length || w.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
				/* @__PURE__ */ (0, $.jsx)(r, {
					label: Y("cleanup:links.columnResult"),
					panelPrefix: "link-results",
					className: "self-start max-w-full",
					value: T,
					onChange: o,
					tabs: [{
						value: "gone",
						label: Y("cleanup:links.dead"),
						badge: /* @__PURE__ */ (0, $.jsx)(f, {
							className: "ml-1.5",
							value: C.length
						})
					}, {
						value: "unclear",
						label: Y("cleanup:links.unreached"),
						badge: /* @__PURE__ */ (0, $.jsx)(f, {
							className: "ml-1.5",
							value: w.length
						})
					}]
				}),
				/* @__PURE__ */ (0, $.jsx)("div", {
					role: "tabpanel",
					id: "link-results-panel-gone",
					"aria-labelledby": "link-results-tab-gone",
					hidden: T !== "gone",
					children: T === "gone" && (C.length ? /* @__PURE__ */ (0, $.jsx)(vn, {
						title: Y("cleanup:links.dead"),
						items: C,
						hint: mn,
						picked: l,
						onPick: d,
						confirmed: !0,
						footer: S && /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("p", {
							className: "mr-auto min-w-0 text-caption-1-regular text-text-secondary",
							children: gn
						}), /* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
							disabled: !x || y,
							...W(b),
							onClick: ae,
							children: Y("cleanup:links.deleteDeadCount", { count: C.length })
						})] }),
						actions: (e) => [{
							action: M(Y("cleanup:links.deleteSelected", { count: e.length })),
							items: e,
							host: ie,
							disabled: !x || !S || y || b,
							rowAction: {
								label: Y("cleanup:links.deleteDead"),
								icon: g
							}
						}]
					}) : /* @__PURE__ */ (0, $.jsx)(_, {
						size: "compact",
						icon: St,
						title: Y("cleanup:links.noDead"),
						children: null
					}))
				}),
				/* @__PURE__ */ (0, $.jsx)("div", {
					role: "tabpanel",
					id: "link-results-panel-unclear",
					"aria-labelledby": "link-results-tab-unclear",
					hidden: T !== "unclear",
					children: T === "unclear" && (w.length ? /* @__PURE__ */ (0, $.jsx)(vn, {
						title: Y("cleanup:links.unreached"),
						items: w,
						hint: hn,
						picked: s,
						onPick: c,
						retry: S ? (e) => j([e]) : void 0,
						retrying: !x || y || b,
						footer: D.length > 0 && /* @__PURE__ */ (0, $.jsx)(i, {
							variant: "primary",
							leadingIcon: pn,
							disabled: !x || b,
							...W(y),
							onClick: () => j(D.map((e) => e.id)),
							children: Y("cleanup:links.retryAll", { count: D.length })
						}),
						controls: D.length > 0 && /* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
							leadingIcon: pn,
							disabled: !x || b || !O.length,
							...W(y),
							onClick: () => j(O),
							children: n
						})
					}) : /* @__PURE__ */ (0, $.jsx)(_, {
						size: "compact",
						icon: St,
						title: Y("cleanup:links.noRetry"),
						children: null
					}))
				})
			] }) : S && !P ? /* @__PURE__ */ (0, $.jsx)(_, {
				size: "compact",
				icon: h.total ? St : tn,
				title: h.total ? Y("cleanup:links.checkClear") : Y("cleanup:links.nothingChecked"),
				children: h.total ? ze(h) : null
			}) : null]
		}) : null;
	}
	return !F && h?.status === "idle" && k && (F = /* @__PURE__ */ (0, $.jsx)(_, {
		size: "compact",
		icon: tn,
		title: k.total ? Y("cleanup:links.notChecked") : Y("cleanup:links.noLinks"),
		children: k.total ? Y("cleanup:links.notCheckedHint") : null
	})), /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "link-manager",
		"aria-labelledby": "link-manager-title",
		className: "flex min-w-0 scroll-mt-20 flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("header", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)("h2", {
					id: "link-manager-title",
					"data-copy-key": "cleanup.tools.links",
					"data-link-page-heading": "",
					children: Y("cleanup:tools.links")
				}), /* @__PURE__ */ (0, $.jsx)(i, {
					"data-link-check": "",
					leadingIcon: fn,
					disabled: !x || b || k?.total === 0,
					...W(y),
					onClick: () => j(),
					children: Y(y ? "cleanup:links.checking" : S ? "cleanup:links.checkAgain" : "cleanup:links.checkLinks")
				})]
			}),
			p.query.isError && /* @__PURE__ */ (0, $.jsx)(L, {
				titleKey: "cleanup:links.pruneStatusFailed",
				query: p.query
			}),
			t.isError ? /* @__PURE__ */ (0, $.jsx)(L, {
				titleKey: "cleanup:links.statsLoadFailed",
				query: t
			}) : k && /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-3 md:flex-row",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 md:w-1/4 md:min-w-46 md:shrink-0",
					children: /* @__PURE__ */ (0, $.jsx)(Z, {
						icon: tn,
						label: Y("cleanup:links.totalLinks"),
						figure: _n(k.total),
						meta: Y("cleanup:links.entitySpread", { count: k.entities })
					})
				}), (Object.keys(k.by_kind).length > 0 || A.length > 0) && /* @__PURE__ */ (0, $.jsxs)("div", {
					className: Re({ className: "flex min-w-0 flex-1 flex-col justify-center gap-3" }),
					children: [Object.keys(k.by_kind).length > 0 && /* @__PURE__ */ (0, $.jsxs)("section", { children: [/* @__PURE__ */ (0, $.jsx)("h3", {
						"data-copy-key": "cleanup.links.types",
						className: "mb-2 text-body-2-medium text-text-secondary",
						children: Y("cleanup:links.types")
					}), /* @__PURE__ */ (0, $.jsx)("ul", {
						"aria-label": Y("cleanup:links.types"),
						className: "flex flex-wrap gap-x-5 gap-y-2",
						children: Object.entries(k.by_kind).map(([e, t]) => /* @__PURE__ */ (0, $.jsxs)("li", {
							className: "inline-flex items-center gap-1.5 text-body-2-medium",
							children: [ne[e] || e, /* @__PURE__ */ (0, $.jsx)(u, {
								variant: "caption",
								color: "neutral",
								children: _n(t)
							})]
						}, e))
					})] }), A.length > 0 && /* @__PURE__ */ (0, $.jsxs)("section", { children: [/* @__PURE__ */ (0, $.jsx)("h3", {
						"data-copy-key": "cleanup.links.topSites",
						className: "mb-2 text-body-2-medium text-text-secondary",
						children: Y("cleanup:links.topSites")
					}), /* @__PURE__ */ (0, $.jsx)("ul", {
						className: "flex min-w-0 flex-wrap gap-x-5 gap-y-2",
						children: A.map(([e, t]) => /* @__PURE__ */ (0, $.jsxs)("li", {
							"data-top-host": "",
							className: "inline-flex min-w-0 max-w-full items-center gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsxs)("a", {
								href: `https://${e}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex min-w-0 items-center gap-1.5 text-body-2-medium text-text-primary",
								children: [
									/* @__PURE__ */ (0, $.jsx)(be, { linkId: k.top_host_link_ids?.[e] }),
									/* @__PURE__ */ (0, $.jsx)("span", {
										className: "min-w-0 wrap-anywhere",
										children: e
									}),
									/* @__PURE__ */ (0, $.jsx)(De, {
										"aria-hidden": !0,
										className: "size-(--icon-inline) shrink-0"
									})
								]
							}), /* @__PURE__ */ (0, $.jsx)(u, {
								variant: "caption",
								color: "neutral",
								children: /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums",
									children: _n(t)
								})
							})]
						}, e))
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: se
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-w-0 empty:hidden",
				children: F
			})
		]
	});
}
// src/react/data-cleanup/organize-card.tsx
var bn = {
	output_root: "",
	skip_dirs: [],
	only_dirs: [],
	prefix_min_count: 0,
	collision: "skip"
}, xn = (e, t, n) => {
	let r = [
		n.output_root ? Y("cleanup:organize.ruleOutputRoot", { root: n.output_root }) : "",
		n.skip_dirs.length ? Y("cleanup:organize.ruleSkipDirs", { count: n.skip_dirs.length }) : "",
		n.only_dirs.length ? Y("cleanup:organize.ruleOnlyDirs", { count: n.only_dirs.length }) : "",
		n.prefix_min_count > 0 ? Y("cleanup:organize.rulePrefix", { count: n.prefix_min_count }) : "",
		n.collision === "suffix" ? Y("cleanup:organize.ruleCollisionSuffix") : Y("cleanup:organize.ruleCollisionSkip")
	].filter(Boolean);
	return (t ? Y("cleanup:organize.applyBodyPath", {
		name: e,
		path: t
	}) : Y("cleanup:organize.applyBodyAll", { name: e })) + (r.length ? Y("cleanup:organize.applyRules", { rules: r.join(Y("cleanup:organize.ruleGap")) }) : "");
}, Sn = Y("cleanup:organize.rollbackBody"), Cn = 8;
function wn(e) {
	return e.split(/[,，;\n\r]+/).map((e) => e.trim()).filter(Boolean);
}
function Tn(e) {
	return (e || []).join(", ");
}
function En(e, t) {
	return e === "skip" ? Y("cleanup:organize.collisionSkip") : e === "suffix" ? Y("cleanup:organize.collisionSuffix") : t;
}
function Dn({ plan: e }) {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("ol", {
		className: "mt-2 flex min-w-0 flex-col gap-1",
		children: e.rows.slice(0, Cn).map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
			className: "flex min-w-0 items-center gap-2 text-caption-1-regular text-text-secondary",
			children: [
				/* @__PURE__ */ (0, $.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.current_path,
					className: "min-w-0 truncate",
					children: Ie(e.current_path)
				}),
				/* @__PURE__ */ (0, $.jsx)("span", {
					"aria-hidden": !0,
					children: "→"
				}),
				/* @__PURE__ */ (0, $.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.target_path,
					className: "min-w-0 truncate text-text-primary",
					children: Ie(e.target_path)
				})
			]
		}, e.current_path))
	}), e.truncated || e.rows.length > Cn ? /* @__PURE__ */ (0, $.jsx)("p", {
		className: "text-caption-1-regular text-text-secondary",
		children: Y("cleanup:organize.planTruncated")
	}) : null] });
}
function On({ toast: e, failure: t }) {
	let n = X({
		queryKey: P,
		queryFn: ({ signal: e }) => at(e)
	}).data, r = n?.locations ?? [], [a, o] = (0, Q.useState)(""), s = r.some((e) => e.location === a) ? a : r[0]?.location ?? "", c = n?.templates?.[s], [l, u] = (0, Q.useState)(null), d = l?.location === s ? l : {
		location: s,
		file: c?.file ?? "",
		dir: c?.dir ?? ""
	}, f = (e) => {
		u({
			...d,
			...e
		}), R.reset();
	}, m = n?.organize_rules?.defaults ?? bn, [h, g] = (0, Q.useState)(null), _ = h ?? m, [b, x] = (0, Q.useState)(null), [S, w] = (0, Q.useState)(null), T = b ?? Tn(_.skip_dirs), te = S ?? Tn(_.only_dirs), E = (e) => {
		g({
			..._,
			...e
		}), "skip_dirs" in e && x(null), "only_dirs" in e && w(null), M(null), R.reset();
	}, ne = (e) => {
		let t = e.javorg_mode ? n?.organize_rules?.preset_rules?.[e.javorg_mode] : void 0, r = {
			output_root: e.output_root ?? t?.output_root ?? "",
			skip_dirs: e.skip_dirs ?? t?.skip_dirs ?? [],
			only_dirs: e.only_dirs ?? t?.only_dirs ?? [],
			prefix_min_count: e.prefix_min_count ?? t?.prefix_min_count ?? 0,
			collision: e.collision ?? t?.collision ?? "skip"
		};
		g(r), x(null), w(null);
	}, [re, O] = (0, Q.useState)({
		location: "",
		path: ""
	}), k = re.location === s ? re.path : "", A = (0, Q.useRef)({
		location: s,
		path: k
	});
	A.current = {
		location: s,
		path: k
	};
	let [j, M] = (0, Q.useState)(null), ie = (0, Q.useRef)(null), ce = (0, Q.useRef)(null), le = (0, Q.useRef)(null), I = X({
		queryKey: [
			"organize-example",
			d.file,
			d.dir
		],
		queryFn: ({ signal: e }) => ot(d.file, d.dir, e),
		enabled: !!n
	}), [ue, de] = (0, Q.useState)("file"), L = (0, Q.useRef)(!1), fe = (0, Q.useRef)(null);
	(0, Q.useLayoutEffect)(() => {
		let e = fe.current;
		if (!e) return;
		fe.current = null;
		let t = (e.field === "file" ? ie : ce).current;
		t?.focus(), t?.setSelectionRange(e.caret, e.caret);
	});
	let pe = () => ({
		location: s,
		path: k.trim(),
		file_template: d.file.trim(),
		dir_template: d.dir.trim(),
		output_root: _.output_root,
		skip_dirs: wn(T),
		only_dirs: wn(te),
		prefix_min_count: Number(_.prefix_min_count) || 0,
		collision: _.collision || "skip"
	}), R = Zt({
		mutationFn: Ot,
		onError: (e) => {
			let t = /整理路径/.test(G(e)) ? "path" : p.test(G(e)) ? "dir" : "file";
			M(t), (t === "path" ? le : t === "dir" ? ce : ie).current?.focus();
		}
	}), z = Zt({
		mutationFn: ({ initial: e }) => Et(e),
		onSuccess: (e, t) => {
			e.path && t.location === A.current.location && t.path === A.current.path && (O({
				location: t.location,
				path: e.path
			}), M(null), R.reset(), le.current?.focus());
		}
	}), B = Yt({
		queryKey: P,
		queryFn: ({ signal: e }) => at(e),
		start: Wt,
		jobOf: (e) => e,
		withJob: $t,
		onStarted: () => R.reset(),
		onFinish: (n) => {
			if (q.invalidateQueries({
				queryKey: P,
				exact: !0
			}), n.status !== "complete") return;
			let { text: r, failed: i } = wt(n);
			i ? t(Y("cleanup:tools.organize"), Error(Y("cleanup:organize.rowsFailed", { count: i }))) : e(r.replace(/。$/, ""));
		}
	}), me = B.running || B.start.isPending, V = B.query.error, he = JSON.stringify(R.variables) === JSON.stringify(pe()), ge = he ? R.data : void 0, _e = Number(ge?.counts?.change || 0), be = D[s] || s, xe = (e) => {
		f(e), M(null), R.reset();
	}, Ce = (e) => {
		let t = (ue === "file" ? ie : ce).current, n = d[ue], r = L.current ? t?.selectionStart ?? n.length : n.length, i = L.current ? t?.selectionEnd ?? r : r, a = `{${e}}`;
		fe.current = {
			field: ue,
			caret: r + a.length
		}, xe({ [ue]: n.slice(0, r) + a + n.slice(i) });
	}, we = () => {
		if (R.isPending || me || !s) return;
		B.dismiss(), B.start.reset(), M(null);
		let e = wn(T), t = wn(te);
		g({
			..._,
			skip_dirs: e,
			only_dirs: t
		}), x(null), w(null), R.mutate({
			...pe(),
			skip_dirs: e,
			only_dirs: t
		});
	}, Te = () => {
		let e = R.variables;
		e && ge && _e && He({
			title: Y("cleanup:tools.organize"),
			body: xn(be, e.path, {
				output_root: e.output_root || "",
				skip_dirs: e.skip_dirs || [],
				only_dirs: e.only_dirs || [],
				prefix_min_count: e.prefix_min_count || 0,
				collision: e.collision || "skip"
			}),
			confirmLabel: Y("cleanup:tools.organize"),
			onConfirm: async () => {
				await B.start.mutateAsync({
					kind: "apply",
					request: e
				}), Nt({
					...n?.templates ?? {},
					[e.location]: {
						file: e.file_template,
						dir: e.dir_template
					}
				});
			}
		});
	}, De = () => void He({
		title: Y("cleanup:organize.rollbackTitle"),
		body: Sn,
		confirmLabel: Y("cleanup:organize.rollbackConfirm"),
		onConfirm: () => B.start.mutateAsync({ kind: "rollback" })
	}), H = null, Oe = !!_e && !me && !B.outcome && !V, U = B.job, Ae = B.outcome;
	if (V) H = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: /* @__PURE__ */ (0, $.jsx)("span", {
			"data-copy-key": "cleanup.organize.statusUnavailable",
			children: Y("cleanup:organize.statusUnavailable")
		}),
		action: /* @__PURE__ */ (0, $.jsx)(i, {
			size: "small",
			variant: "secondary",
			disabled: B.query.isFetching,
			onClick: () => void B.query.refetch(),
			children: Y("cleanup:shared.retry")
		}),
		children: G(V)
	});
	else if (U?.status === "running") {
		let e = K(U) || Vt(U) || Y("cleanup:organize.running");
		H = /* @__PURE__ */ (0, $.jsx)(Ee, {
			embedded: !0,
			kind: ke("organize", U.stage_code),
			label: e,
			value: Math.min(U.checked || 0, U.total || 0),
			total: U.total
		});
	} else if (Ae?.status === "failed") H = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:organize.incomplete"),
		children: K(Ae, "error") || Y("cleanup:shared.checkTaskLogFiles")
	});
	else if (Ae) {
		let { text: e, failed: t } = wt(Ae);
		H = /* @__PURE__ */ (0, $.jsx)(N, {
			tone: t ? "warning" : "success",
			title: Y(t ? "cleanup:shared.partiallyCompleted" : "cleanup:organize.result"),
			children: e
		});
	} else B.start.isError ? H = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:organize.failed"),
		children: G(B.start.error)
	}) : R.isPending ? H = /* @__PURE__ */ (0, $.jsx)(Ee, {
		embedded: !0,
		kind: ke("organize", "organize.checkingPlan"),
		label: Y("cleanup:organize.checkingPlan")
	}) : R.isError && he ? H = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:organize.previewFailed"),
		children: G(R.error)
	}) : ge && (H = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(N, {
		tone: "neutral",
		title: Y("cleanup:organize.previewResult"),
		children: Dt(ge)
	}), _e ? /* @__PURE__ */ (0, $.jsx)(Dn, { plan: ge }) : null] }));
	let je = n?.organize_rules?.collisions ?? [{
		id: "skip",
		label: Y("cleanup:organize.collisionSkip")
	}, {
		id: "suffix",
		label: Y("cleanup:organize.collisionSuffix")
	}];
	return /* @__PURE__ */ (0, $.jsxs)(v, {
		layout: "stack",
		id: "organize",
		labelledBy: "cleanup-organize-title",
		attributes: { "data-cleanup-organize": "" },
		footer: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			n?.last_batch ? /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
				disabled: !!V,
				...W(me),
				onClick: De,
				children: Y("cleanup:organize.rollbackLastBatch")
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(i, {
				variant: Oe ? "secondary" : "primary",
				disabled: !r.length || me || !!V,
				...W(R.isPending),
				onClick: we,
				children: Y("cleanup:organize.preview")
			}),
			Oe ? /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "primary",
				onClick: Te,
				children: Y("cleanup:organize.apply")
			}) : null
		] }),
		children: [
			/* @__PURE__ */ (0, $.jsx)(y, {
				id: "cleanup-organize-title",
				gap: "medium",
				children: Y("cleanup:organize.title")
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: F
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "mt-3 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"data-organize-scope": !0,
						className: "flex min-w-0 flex-wrap items-start gap-2",
						children: [r.length ? /* @__PURE__ */ (0, $.jsx)(ve, {
							"aria-label": Y("cleanup:organize.storageLabel"),
							prefix: Y("cleanup:organize.storagePrefix"),
							className: "w-fit min-w-25",
							selectedKey: s || null,
							onSelectionChange: (e) => {
								e !== null && (o(String(e)), O({
									location: String(e),
									path: ""
								}), M(null), R.reset(), z.reset(), L.current = !1);
							},
							children: r.map((e) => /* @__PURE__ */ (0, $.jsxs)(ye, {
								id: e.location,
								textValue: D[e.location] || e.location,
								children: [/* @__PURE__ */ (0, $.jsx)(Se, { mark: ae[e.location] || "database" }), D[e.location] || e.location]
							}, e.location))
						}) : null, /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex min-w-0 basis-64 flex-1 items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(C, {
								"aria-label": Y("cleanup:organize.pathLabel"),
								className: "min-w-0 flex-1",
								placeholder: Y("cleanup:organize.pathPlaceholder"),
								name: "organize-path",
								autoComplete: "off",
								spellCheck: "false",
								value: k,
								ref: le,
								isInvalid: j === "path",
								onChange: (e) => {
									O({
										location: s,
										path: e
									}), M(null), R.reset(), z.reset();
								}
							}), /* @__PURE__ */ (0, $.jsx)(ee, {
								icon: an,
								"aria-label": Y("cleanup:organize.choosePath"),
								...W(z.isPending),
								onClick: () => z.mutate({
									initial: k || r.find((e) => e.location === s)?.roots[0] || "",
									location: s,
									path: k
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: se
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: Y("cleanup:organize.codeRulesHint")
					}),
					z.isError ? /* @__PURE__ */ (0, $.jsxs)(N, {
						tone: "error",
						title: Y("cleanup:organize.pickerFailed"),
						children: [G(z.error), Y("cleanup:organize.pickerFallback")]
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(C, {
						label: Y("cleanup:organize.fileTemplate"),
						placeholder: "{code}[ {title}]",
						value: d.file,
						ref: ie,
						spellCheck: "false",
						isInvalid: j === "file",
						onFocus: () => {
							de("file"), L.current = !0;
						},
						onChange: (e) => xe({ file: e })
					}),
					/* @__PURE__ */ (0, $.jsx)(C, {
						label: Y("cleanup:organize.dirTemplate"),
						placeholder: Y("cleanup:organize.dirTemplatePlaceholder"),
						value: d.dir,
						ref: ce,
						spellCheck: "false",
						isInvalid: j === "dir",
						onFocus: () => {
							de("dir"), L.current = !0;
						},
						onChange: (e) => xe({ dir: e })
					}),
					/* @__PURE__ */ (0, $.jsx)(C, {
						label: Y("cleanup:organize.outputRoot"),
						placeholder: Y("cleanup:organize.outputRootPlaceholder"),
						value: _.output_root,
						spellCheck: "false",
						onChange: (e) => E({ output_root: e })
					}),
					/* @__PURE__ */ (0, $.jsx)(C, {
						label: Y("cleanup:organize.skipDirs"),
						placeholder: Y("cleanup:organize.skipDirsPlaceholder"),
						value: T,
						spellCheck: "false",
						onChange: (e) => {
							x(e), R.reset();
						},
						onBlur: () => E({ skip_dirs: wn(T) })
					}),
					/* @__PURE__ */ (0, $.jsx)(C, {
						label: Y("cleanup:organize.onlyDirs"),
						placeholder: Y("cleanup:organize.onlyDirsPlaceholder"),
						value: te,
						spellCheck: "false",
						onChange: (e) => {
							w(e), R.reset();
						},
						onBlur: () => E({ only_dirs: wn(te) })
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-start gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)(C, {
							label: Y("cleanup:organize.prefixThreshold"),
							className: "w-40",
							placeholder: Y("cleanup:organize.prefixThresholdPlaceholder"),
							value: String(_.prefix_min_count ?? 0),
							spellCheck: "false",
							onChange: (e) => {
								let t = e.replace(/[^\d]/g, "");
								E({ prefix_min_count: t === "" ? 0 : Number(t) });
							}
						}), /* @__PURE__ */ (0, $.jsx)(ve, {
							"aria-label": Y("cleanup:organize.collisionAria"),
							prefix: Y("cleanup:organize.collisionPrefix"),
							className: "w-fit min-w-40",
							selectedKey: _.collision || "skip",
							onSelectionChange: (e) => {
								e !== null && E({ collision: String(e) });
							},
							children: je.map((e) => /* @__PURE__ */ (0, $.jsx)(ye, {
								id: e.id,
								textValue: En(e.id, e.label),
								children: En(e.id, e.label)
							}, e.id))
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: Y("cleanup:organize.rulesHint")
					}),
					n?.presets?.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": Y("cleanup:organize.applyPreset"),
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-caption-1-medium text-text-secondary",
							children: Y("cleanup:organize.applyPreset")
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: n.presets.map((e) => {
								let t = Ve(e, "label");
								return /* @__PURE__ */ (0, $.jsx)(i, {
									variant: "secondary",
									size: "small",
									title: e.example || t,
									className: "max-w-full [&>span]:min-w-0 [&>span]:shrink",
									onClick: () => {
										xe({
											file: e.file,
											dir: e.dir
										}), e.javorg_mode || e.output_root !== void 0 || e.collision ? ne(e) : (g({ ...bn }), x(null), w(null)), L.current = !1, R.reset();
									},
									children: /* @__PURE__ */ (0, $.jsx)("span", {
										className: "truncate",
										children: t
									})
								}, e.id || e.label);
							})
						})]
					}) : null,
					/* @__PURE__ */ (0, $.jsxs)("p", {
						"aria-live": "polite",
						"aria-busy": I.isFetching,
						"data-organize-example": "",
						className: "text-caption-1-regular text-text-secondary",
						children: [
							Y("cleanup:organize.examplePath"),
							/* @__PURE__ */ (0, $.jsx)("code", {
								className: "wrap-anywhere",
								children: I.data?.example || I.data?.error || (I.isError ? G(I.error) : Y("cleanup:organize.previewLoading"))
							}),
							_.output_root ? Y("cleanup:organize.exampleOutputRoot", { root: _.output_root }) : null
						]
					}),
					n?.placeholders?.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": Y("cleanup:organize.insertParameter"),
						children: [/* @__PURE__ */ (0, $.jsxs)("p", {
							className: "text-caption-1-regular text-text-secondary",
							"aria-live": "polite",
							children: [/* @__PURE__ */ (0, $.jsx)("strong", {
								className: "text-caption-1-semibold text-text-primary",
								children: Y("cleanup:organize.insertParameter")
							}), Y("cleanup:organize.insertTarget", { target: Y(ue === "file" ? "cleanup:organize.fileTemplate" : "cleanup:organize.dirTemplate") })]
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: n.placeholders.map((e) => {
								let t = zt(`labels.organizeTemplates.placeholder.${e.key}`, e.label);
								return /* @__PURE__ */ (0, $.jsx)(i, {
									variant: "ghost",
									size: "small",
									"aria-label": `${t} {${e.key}}`,
									onClick: () => Ce(e.key),
									children: /* @__PURE__ */ (0, $.jsxs)("span", {
										className: "inline-flex flex-wrap items-center gap-x-1.5",
										children: [/* @__PURE__ */ (0, $.jsx)("code", { children: `{${e.key}}` }), /* @__PURE__ */ (0, $.jsx)("span", {
											className: "text-text-secondary",
											children: t
										})]
									})
								}, e.key);
							})
						})]
					}) : null,
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: oe
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"aria-live": "polite",
				className: "mt-3 flex flex-col gap-2 empty:hidden",
				children: H
			})
		]
	});
}
// src/react/data-cleanup/orphan-records-card.tsx
var kn = J("play"), An = Object.fromEntries([
	...fe,
	["rating", Y("catalog:shared.rating")],
	["play_count", Y("catalog:catalogList.plays")],
	["last_played", Y("catalog:catalogList.lastWatched")],
	["o_count", Y("catalog:catalogList.climaxCount")]
]), jn = () => q.invalidateQueries({
	queryKey: ce,
	exact: !0
});
function Mn(e, t) {
	return He({
		title: Y("cleanup:orphans.deleteRecord"),
		holdToConfirm: !0,
		body: Mt(e.records) ? Y("cleanup:orphans.deleteBodyWithActivity", {
			name: e.name,
			records: Mt(e.records)
		}) : Y("cleanup:orphans.deleteBody", { name: e.name }),
		confirmLabel: Y("cleanup:orphans.deleteRecord"),
		danger: !0,
		onConfirm: t
	});
}
async function Nn(e, t) {
	t((await jt(e.id)).blocked.length ? Y("cleanup:orphans.fileRestored", { name: e.name }) : Y("cleanup:orphans.recordDeleted", { name: e.name })), jn();
}
function Pn({ item: e, toast: t }) {
	let [n, r] = (0, Q.useState)(e.candidates[0]?.id ?? null), a = Zt({
		mutationFn: () => Fe(e.id, Number(n)),
		onSuccess: () => {
			let r = e.candidates.find((e) => e.id === n);
			t(Y("cleanup:orphans.attached", {
				name: e.name,
				target: r?.name ?? Y("cleanup:orphans.selectedFile")
			})), jn();
		},
		onError: (e) => t(G(e))
	}), o = Zt({ mutationFn: () => Nn(e, t) }), s = () => {
		Mn(e, () => o.mutateAsync());
	}, c = a.isPending || o.isPending;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
				size: "small",
				...W(c),
				onClick: s,
				children: Y("cleanup:orphans.deleteRecord")
			}),
			e.candidates.length ? /* @__PURE__ */ (0, $.jsx)(ve, {
				"data-orphan-target": "",
				"aria-label": Y("cleanup:orphans.targetLabel", { name: e.name }),
				prefix: Y("cleanup:orphans.targetPrefix"),
				className: "w-52",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && r(Number(e));
				},
				children: e.candidates.map((e) => /* @__PURE__ */ (0, $.jsx)(ye, {
					id: e.id,
					textValue: Le(e),
					children: Le(e)
				}, e.id))
			}) : null,
			e.candidates.length ? /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "primary",
				size: "small",
				disabled: n === null,
				...W(c),
				onClick: () => a.mutate(),
				children: Y("cleanup:orphans.moveActivity")
			}) : null
		]
	});
}
function Fn({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "relative inline-grid aspect-16/10 w-24 flex-none place-items-center max-cleanup-tight:hidden overflow-hidden rounded-lg border border-separator-border bg-media-placeholder text-text-tertiary",
			children: [/* @__PURE__ */ (0, $.jsx)(kn, {
				"aria-hidden": !0,
				className: "size-5"
			}), e.has_thumb ? /* @__PURE__ */ (0, $.jsx)(x, {
				src: `/thumb?id=${e.id}&c=4`,
				alt: "",
				loading: "lazy",
				className: "absolute inset-0 size-full object-contain"
			}) : null]
		}), /* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				title: e.name,
				className: "truncate text-body-regular text-text-primary",
				children: e.name
			}), /* @__PURE__ */ (0, $.jsxs)("small", {
				className: "flex min-w-0 items-center gap-1.5 text-caption-1-regular text-text-secondary",
				children: [
					e.code ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "shrink-0",
						children: e.code
					}) : null,
					e.code && e.location ? /* @__PURE__ */ (0, $.jsx)("span", {
						"aria-hidden": "true",
						children: "·"
					}) : null,
					e.location ? /* @__PURE__ */ (0, $.jsx)(xe, {
						source: e.location,
						label: D[e.location] || e.location
					}) : null
				]
			})]
		})]
	});
}
function In({ toast: e }) {
	let [t, n] = (0, Q.useState)([]), r = X({
		queryKey: ce,
		queryFn: ({ signal: e }) => st(e)
	}), i = r.data?.items ?? [], a = { receipt: e }, o = (t) => {
		let n = [{
			id: "delete",
			label: Y("cleanup:orphans.deleteRecord"),
			icon: g,
			danger: !0,
			run: () => {
				Mn(t, () => Nn(t, e));
			}
		}];
		return t.candidates.length && n.unshift({
			id: "target",
			label: Y("cleanup:orphans.targetLabel", { name: t.name }),
			icon: bt,
			run: (e) => {
				e.querySelector("[data-orphan-target] button")?.click();
			}
		}), n;
	}, s = (e) => {
		let t = null;
		return {
			key: "purge",
			label: Y("cleanup:orphans.deleteSelectedCount", { count: e }),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: (e) => ({
				title: Y("cleanup:orphans.deleteSelectedTitle"),
				danger: !0,
				body: Y("cleanup:orphans.deleteSelectedBody", { count: e.length }),
				items: e.map((e) => e.name)
			}),
			run: async (e) => {
				t = await jt(e.map((e) => e.id));
			},
			receipt: () => t ? Y("cleanup:orphans.purged", { count: t.purged }) + (t.blocked.length ? Y("cleanup:orphans.purgedBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, c = [
		{
			id: "item",
			label: Y("cleanup:shared.video"),
			width: 480,
			min: 320,
			value: (e) => e.name,
			render: (e) => /* @__PURE__ */ (0, $.jsx)(Fn, { item: e })
		},
		{
			id: "records",
			label: Y("cleanup:orphans.columnActivity"),
			width: 176,
			min: 144,
			value: (e) => Mt(e.records),
			filter: {
				values: (e) => Object.keys(e.records).filter((t) => e.records[t]),
				option: (e) => ({ label: An[e] || e })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				className: "block min-w-0 whitespace-normal wrap-anywhere",
				children: Mt(e.records) || Y("cleanup:shared.none")
			})
		},
		{
			id: "target",
			label: Y("cleanup:shared.actions"),
			width: i.some((e) => e.candidates.length) ? 360 : 128,
			min: 128,
			value: (e) => e.candidates.length,
			render: (t) => /* @__PURE__ */ (0, $.jsx)(Pn, {
				item: t,
				toast: e
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsx)("section", {
		id: "orphan-records",
		"aria-labelledby": "orphan-records-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: r.isError ? /* @__PURE__ */ (0, $.jsxs)(v, {
			layout: "stack",
			labelledBy: "orphan-records-title",
			children: [/* @__PURE__ */ (0, $.jsx)(y, {
				id: "orphan-records-title",
				children: Y("cleanup:tools.orphanRecords")
			}), /* @__PURE__ */ (0, $.jsx)(L, {
				titleKey: "cleanup:orphans.loadFailed",
				query: r
			})]
		}) : /* @__PURE__ */ (0, $.jsx)(h, {
			preferenceId: "orphan-records",
			label: Y("cleanup:orphans.tableLabel"),
			items: i,
			columns: c,
			contextOperations: o,
			title: Y("cleanup:tools.orphanRecords"),
			titleId: "orphan-records-title",
			unit: Y("cleanup:orphans.unit"),
			description: le,
			rowId: (e) => String(e.id),
			rowLabel: (e) => e.name,
			searchText: (e) => [
				e.name,
				e.code,
				...e.candidates.map((e) => e.name)
			].join(" "),
			selected: t,
			onSelected: n,
			actions: (e) => [{
				items: e,
				host: a,
				action: s(e.length),
				done: () => {
					n([]), jn();
				}
			}]
		})
	});
}
// src/react/data-cleanup/performer-delete-card.tsx
function Ln({ person: e }) {
	let t = Ke("performer", e.k, e.entity_id);
	return /* @__PURE__ */ (0, $.jsxs)("a", {
		href: Je("performer", e.k, e.entity_id),
		title: t,
		className: "flex min-w-0 items-center gap-3 text-text-primary",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			"aria-hidden": !0,
			className: Ue("relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium", T),
			dangerouslySetInnerHTML: { __html: `<span>${Ye(mt(t))}</span>` + qe({
				kind: "performer",
				id: e.entity_id,
				hasImage: e.has_image,
				version: e.image_version,
				focus: e.avatar_focus,
				thumb: !0
			}) }
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "min-w-0 wrap-anywhere",
			children: t
		})]
	});
}
function Rn(e, t, n) {
	let r = (e) => e.slice(0, 5).join(Y("cleanup:shared.listSeparator")), i = e.length > 5 ? Y("cleanup:performerDelete.moreNames", {
		names: r(e),
		total: e.length
	}) : r(e), a = t.length > 5 ? Y("cleanup:performerDelete.moreExamples", {
		examples: r(t),
		total: t.length
	}) : r(t);
	return [
		Y("cleanup:performerDelete.bodyScope", {
			names: i,
			count: n.total,
			size: ht(n.bytes)
		}),
		Y("cleanup:performerDelete.bodyWarning"),
		...n.shared ? [Y("cleanup:performerDelete.sharedFiles", { count: n.shared })] : [],
		Y("cleanup:performerDelete.bodyExamples", { examples: a })
	].join(Y("cleanup:shared.sentenceGap"));
}
function zn({ toast: e }) {
	Xt();
	let n = X({
		queryKey: I,
		queryFn: ({ signal: e }) => Xe(e)
	}), [r, a] = (0, Q.useState)([]), [o, s] = (0, Q.useState)(""), [c, l] = (0, Q.useState)(null), [u, f] = (0, Q.useState)(""), p = {
		receipt: e,
		failure: (e) => f(G(e))
	}, m = (0, Q.useMemo)(() => [
		{
			id: "name",
			label: Y("cleanup:shared.actress"),
			width: 280,
			min: 160,
			value: (e) => e.k,
			filter: {
				values: (e) => e.k,
				option: (e, t) => ({
					label: Ke("performer", e, t?.entity_id),
					searchTerms: t?.aliases,
					leading: t && /* @__PURE__ */ (0, $.jsx)(d, { person: {
						...t,
						id: t.entity_id,
						name: e
					} })
				})
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)(Ln, { person: e })
		},
		{
			id: "works",
			label: Y("cleanup:shared.videos"),
			width: 104,
			min: 80,
			value: (e) => e.n,
			filter: {
				range: "count",
				value: (e) => e.n
			},
			render: (e) => Y("cleanup:performerDelete.videoCount", { count: e.n })
		},
		{
			id: "files",
			label: Y("cleanup:shared.files"),
			width: 104,
			min: 80,
			value: (e) => e.file_count,
			filter: {
				range: "count",
				value: (e) => e.file_count
			},
			render: (e) => Y("cleanup:performerDelete.fileCount", { count: e.file_count })
		},
		{
			id: "bytes",
			label: Y("cleanup:performerDelete.columnSize"),
			width: 136,
			min: 104,
			value: (e) => e.bytes,
			filter: {
				range: "size",
				value: (e) => e.bytes
			},
			render: (e) => ht(e.bytes)
		}
	], []), _ = o.toLocaleLowerCase(), b = (n.data?.items || []).filter((e) => !_ || [
		e.k,
		Ke("performer", e.k, e.entity_id),
		...e.aliases
	].some((e) => e.toLocaleLowerCase().includes(_))), ee = () => {
		let e = null, t = null;
		return {
			key: "performer-delete",
			label: Y("cleanup:performerDelete.deleteSelected"),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: async (t) => {
				f("");
				let n = await Ze(t.map((e) => e.entity_id));
				if (!n.total) throw Error(Y("cleanup:performerDelete.nothingToDelete"));
				e = n;
				let r = n.performers.map((e) => Ke("performer", e.name, e.id)), i = [...new Set(n.items.map((e) => e.code || e.name || `#${e.id}`))];
				return {
					title: Y("cleanup:performerDelete.confirmTitle"),
					confirmLabel: Y("cleanup:performerDelete.confirm"),
					danger: !0,
					body: Rn(r, i, n)
				};
			},
			run: async () => {
				t = await Ge(e), l(t), await Promise.all([q.invalidateQueries({
					queryKey: I,
					exact: !0
				}), q.invalidateQueries({
					queryKey: Te,
					exact: !0
				})]);
			},
			receipt: () => t ? Y("cleanup:performerDelete.purged", { count: t.purged }) + (t.blocked.length ? Y("cleanup:performerDelete.doneBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, x = c ? [
		...c.blocked.map((e) => ({
			path: e.path,
			reason: zt(e.reason_code ?? "", e.reason, e.reason_params)
		})),
		...c.cleanup_pending,
		...c.cache_blocked.map((e) => ({
			path: e.name,
			reason: e.reason
		}))
	] : [];
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "batch-delete",
		className: "flex min-w-0 scroll-mt-20 flex-col gap-3",
		"aria-label": Y("cleanup:tools.bulkDelete"),
		children: [
			n.isPending ? /* @__PURE__ */ (0, $.jsx)("div", { dangerouslySetInnerHTML: { __html: Be("batch-delete") } }) : n.isError ? /* @__PURE__ */ (0, $.jsxs)(v, {
				layout: "stack",
				labelledBy: "batch-delete-title",
				children: [/* @__PURE__ */ (0, $.jsx)(y, {
					id: "batch-delete-title",
					children: Y("cleanup:tools.bulkDelete")
				}), /* @__PURE__ */ (0, $.jsx)(N, {
					tone: "error",
					title: Y("cleanup:performerDelete.loadFailed"),
					action: /* @__PURE__ */ (0, $.jsx)(i, {
						variant: "secondary",
						size: "small",
						onClick: () => void n.refetch(),
						children: Y("cleanup:shared.retry")
					}),
					children: G(n.error)
				})]
			}) : /* @__PURE__ */ (0, $.jsx)(h, {
				preferenceId: "performer-delete",
				label: Y("cleanup:performerDelete.tableLabel"),
				title: Y("cleanup:tools.bulkDelete"),
				titleId: "batch-delete-title",
				unit: Y("cleanup:performerDelete.unit"),
				description: t,
				items: b,
				columns: m,
				rowId: (e) => String(e.entity_id),
				rowLabel: (e) => Ke("performer", e.k, e.entity_id),
				selected: r,
				onSelected: a,
				toolbarActions: /* @__PURE__ */ (0, $.jsx)(S, {
					label: Y("cleanup:performerDelete.search"),
					value: o,
					onQuery: (e) => {
						s(e), a([]);
					}
				}),
				actions: (e, t) => [{
					action: ee(),
					items: e,
					host: p,
					done: t,
					rowAction: {
						label: Y("cleanup:performerDelete.deleteVideosForRow"),
						icon: g
					}
				}]
			}),
			u ? /* @__PURE__ */ (0, $.jsx)(N, {
				tone: "error",
				title: Y("cleanup:performerDelete.planFailed"),
				children: u
			}) : null,
			c ? /* @__PURE__ */ (0, $.jsx)(N, {
				tone: x.length ? "warning" : "info",
				title: Y("cleanup:performerDelete.purged", { count: c.purged }),
				extra: x.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					className: "flex flex-col gap-2 text-body-2-regular wrap-anywhere",
					children: x.slice(0, 5).map((e, t) => /* @__PURE__ */ (0, $.jsx)("p", { children: Y("shell:format.withNote", {
						text: e.path,
						note: e.reason
					}) }, t))
				}) : null,
				children: x.length ? Y("cleanup:performerDelete.partialFailure", {
					count: c.blocked.length,
					quarantined: c.cleanup_pending.length,
					cacheFiles: c.cache_blocked.length
				}) : Y("cleanup:performerDelete.done")
			}) : null
		]
	});
}
// src/react/data-cleanup/resource-sync-card.tsx
var Bn = J("git-compare"), Vn = J("rotate-cw"), Hn = Y("cleanup:resourceSync.cleanUpDead"), Un = "px-6 py-3", Wn = "inline-grid w-full grid-flow-col auto-cols-fr gap-4 max-plain-stat-pair:grid-flow-row max-plain-stat-pair:grid-cols-2 max-plain-stat-single:grid-cols-1", Gn = (e) => Number(e || 0).toLocaleString();
function Kn({ scan: e, partial: t = !1 }) {
	let n = e.cache ?? {
		files: 0,
		bytes: 0
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("div", {
		className: Wn,
		children: (e.sources ?? []).map((e) => {
			let t = e.online ? "cleanup:resourceSync.online" : "cleanup:resourceSync.offline";
			return /* @__PURE__ */ (0, $.jsxs)(Z, {
				label: he[e.location] || Y("cleanup:resourceSync.storageFallback"),
				icon: () => /* @__PURE__ */ (0, $.jsx)(Se, { mark: ae[e.location] ?? "database" }),
				figure: e.online ? Y("cleanup:resourceSync.missingCount", { count: Number(e.missing || 0) }) : "—",
				meta: e.online ? Bt(e) : Y("cleanup:resourceSync.skipped", { summary: Bt(e) }),
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "absolute end-4 top-4",
					children: /* @__PURE__ */ (0, $.jsx)(on, {
						online: e.online,
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": t.replace(":", "."),
							children: Y(t)
						})
					})
				}), e.online && e.unreadable > 0 && /* @__PURE__ */ (0, $.jsx)("div", {
					"data-snapshot-status": "",
					children: /* @__PURE__ */ (0, $.jsxs)(we, {
						tone: "warning",
						children: [
							Gn(e.unreadable),
							" ",
							Y("cleanup:resourceSync.unreadableDirs")
						]
					})
				})]
			}, e.location);
		})
	}), !t && /* @__PURE__ */ (0, $.jsxs)("div", {
		className: Wn,
		children: [
			/* @__PURE__ */ (0, $.jsx)(Z, {
				icon: A,
				accent: 0,
				label: Y("cleanup:resourceSync.toPurge"),
				figure: Y("cleanup:resourceSync.purgeCount", { count: Number(At(e) || 0) }),
				meta: Y("cleanup:resourceSync.purgeHint")
			}),
			/* @__PURE__ */ (0, $.jsx)(Z, {
				icon: H,
				accent: 1,
				label: Y("cleanup:resourceSync.toVanish"),
				figure: Y("cleanup:resourceSync.vanishCount", { count: Number(e.vanish || 0) }),
				meta: Y("cleanup:resourceSync.vanishHint")
			}),
			/* @__PURE__ */ (0, $.jsx)(Z, {
				icon: vt,
				accent: 2,
				label: Y("cleanup:resourceSync.emptyDirs"),
				figure: Y("cleanup:resourceSync.emptyDirCount", { count: Number(e.empty || 0) }),
				meta: Y("cleanup:resourceSync.emptyDirsHint")
			}),
			/* @__PURE__ */ (0, $.jsx)(Z, {
				icon: Oe,
				accent: 3,
				label: Y("cleanup:resourceSync.cache"),
				figure: Y("cleanup:resourceSync.cacheCount", { count: Number(n.files || 0) }),
				meta: n.files ? ht(n.bytes) : ""
			})
		]
	})] });
}
function qn({ toast: t, writeAccess: n }) {
	let r = Yt({
		queryKey: z,
		queryFn: ({ signal: e }) => ut(e),
		start: Gt,
		onFinish: (e) => {
			if (q.invalidateQueries({
				queryKey: Te,
				exact: !0
			}), q.invalidateQueries({
				queryKey: B,
				exact: !0
			}), e.status !== "complete") return;
			let { done: n, left: r } = Me(e);
			r ? t(Y("cleanup:resourceSync.applyLeftovers", {
				done: Gn(n),
				count: Number(r || 0)
			}), { warning: !0 }) : t(Y("cleanup:resourceSync.cleaned"));
		}
	}), o = Yt({
		queryKey: B,
		queryFn: ({ signal: e }) => dt(e),
		start: Kt,
		onStarted: () => r.dismiss()
	}), s = o.start.isPending ? void 0 : o.job, c = o.running || o.start.isPending, l = r.running || r.start.isPending, u = !!o.job && !!r.job, d = u && n?.readOnly === !1, f = s?.status === "complete" || s?.status === "failed", p = Y(c ? "cleanup:resourceSync.scanning" : f ? "cleanup:resourceSync.scanAgain" : "cleanup:resourceSync.checkFiles"), m = (e) => void He({
		holdToConfirm: !0,
		title: Hn,
		body: je(e),
		confirmLabel: Hn,
		danger: !0,
		onConfirm: () => r.start.mutateAsync(e.scan_id || "")
	}), h = o.start.isPending || o.start.isError ? null : r.outcome, g = (e) => {
		let t = Me(e).left > 0;
		return /* @__PURE__ */ (0, $.jsx)(N, {
			tone: t ? "warning" : "success",
			title: Y(t ? "cleanup:shared.partiallyCompleted" : "cleanup:resourceSync.cleanupResult"),
			children: Pe(e, ht)
		});
	}, _ = null, b = null;
	if (h?.status === "failed") b = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:resourceSync.cleanupIncomplete"),
		action: /* @__PURE__ */ (0, $.jsx)(a, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(h, "error") || Y("cleanup:shared.checkTaskLogFiles")
	});
	else if (h) b = g(h);
	else if (r.running) _ = /* @__PURE__ */ (0, $.jsx)(Ee, {
		embedded: !0,
		kind: ke("resource-apply"),
		label: K(r.job) || Y("cleanup:resourceSync.applying")
	});
	else if (o.start.isError) b = /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:resourceSync.scanFailed"),
		children: G(o.start.error)
	});
	else if (o.query.isError && s) b = /* @__PURE__ */ (0, $.jsx)(L, {
		titleKey: "cleanup:resourceSync.scanStatusUnavailable",
		query: o.query,
		className: Un
	});
	else if (s?.status === "running") {
		let t = Rt(s);
		_ = /* @__PURE__ */ (0, $.jsx)(Ee, {
			embedded: !0,
			kind: ke("resource-scan"),
			label: t,
			labelContent: s.total_sources ? /* @__PURE__ */ (0, $.jsx)(e, { value: t }) : t,
			value: s.completed_sources,
			total: s.total_sources
		}), s.sources?.length && (b = /* @__PURE__ */ (0, $.jsx)(Kn, {
			scan: s,
			partial: !0
		}));
	} else if (s?.status === "failed") b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [s.sources?.length ? /* @__PURE__ */ (0, $.jsx)(Kn, {
		scan: s,
		partial: !0
	}) : null, /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:resourceSync.scanFailed"),
		children: K(s, "error") || Y("cleanup:resourceSync.backgroundScanFailed")
	})] });
	else if (s?.status === "complete" && s.applied) b = r.job?.status === "complete" ? g(r.job) : /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "neutral",
		title: Y("cleanup:resourceSync.cleanupResult"),
		children: Y("cleanup:resourceSync.alreadyCleaned")
	});
	else if (s?.status === "complete") {
		let e = gt(s);
		b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Kn, { scan: s }), e ? /* @__PURE__ */ (0, $.jsx)(N, {
			tone: "neutral",
			title: Y("cleanup:resourceSync.toClean"),
			action: /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
				disabled: !d,
				...W(l),
				onClick: () => {
					d && m(s);
				},
				children: l ? Y("cleanup:resourceSync.applyingButton") : Hn
			}),
			children: Ne(s)
		}) : /* @__PURE__ */ (0, $.jsx)("p", {
			className: "mr-auto text-body-regular text-notification-success-foreground",
			children: Y("cleanup:resourceSync.nothingToClean")
		})] });
	}
	return r.start.isError && !h && (b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [b, /* @__PURE__ */ (0, $.jsx)(N, {
		tone: "error",
		title: Y("cleanup:resourceSync.cleanupFailed"),
		children: G(r.start.error)
	})] })), /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "resource-sync",
		"aria-labelledby": "resource-sync-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: [
			n?.readOnly ? /* @__PURE__ */ (0, $.jsx)(N, {
				tone: "warning",
				action: n.writerUrl ? /* @__PURE__ */ (0, $.jsx)(a, {
					variant: "secondary",
					size: "small",
					href: n.writerUrl,
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": "cleanup.resourceSync.goToPrimary",
						children: Y("cleanup:resourceSync.goToPrimary")
					})
				}) : void 0,
				children: n.readOnlyMessage
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(v, {
				layout: "split",
				labelledBy: "resource-sync-title",
				footer: /* @__PURE__ */ (0, $.jsx)(i, {
					"data-resource-scan": !0,
					leadingIcon: f && !c ? Vn : Bn,
					disabled: !u,
					...W(c),
					onClick: () => {
						u && !c && o.start.mutate();
					},
					children: p
				}),
				children: [
					/* @__PURE__ */ (0, $.jsx)(y, {
						id: "resource-sync-title",
						gap: "small",
						children: Y("cleanup:tools.resourceSync")
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "max-w-190 text-body-2-regular text-text-secondary",
						children: me
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"aria-live": "polite",
						className: "mt-4 flex flex-col gap-2 empty:hidden",
						children: [o.query.isPending || r.query.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
							role: "status",
							"aria-label": Y("cleanup:resourceSync.statusLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-6 rounded-md"
						}) : null, _]
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-4 empty:hidden",
				children: [
					!o.job && o.query.isError ? /* @__PURE__ */ (0, $.jsx)(L, {
						titleKey: "cleanup:resourceSync.scanStatusUnavailable",
						query: o.query,
						className: Un
					}) : null,
					r.query.isError ? /* @__PURE__ */ (0, $.jsx)(L, {
						titleKey: "cleanup:resourceSync.applyStatusUnavailable",
						query: r.query,
						className: Un
					}) : null,
					b
				]
			})
		]
	});
}
// src/react/data-cleanup/data-cleanup-tool-page.tsx
function Jn({ toast: e, writeAccess: t }) {
	let n = X({
		queryKey: ie,
		queryFn: ({ signal: e }) => it(e)
	});
	return n.isError ? /* @__PURE__ */ (0, $.jsx)(L, {
		titleKey: "cleanup:resourceSync.storageLoadFailed",
		query: n
	}) : n.isPending ? /* @__PURE__ */ (0, $.jsx)("p", {
		role: "status",
		children: Y("cleanup:resourceSync.storageLoading")
	}) : _t(n.data) ? /* @__PURE__ */ (0, $.jsx)(qn, {
		toast: e,
		writeAccess: t
	}) : /* @__PURE__ */ (0, $.jsxs)(v, {
		layout: "stack",
		label: Y("cleanup:tools.resourceSync"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(y, { children: Y("cleanup:tools.resourceSync") }),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: Y("cleanup:resourceSync.noDirectories")
			}),
			/* @__PURE__ */ (0, $.jsx)("a", {
				href: "/settings/library",
				className: "text-body-medium text-accent-600 underline",
				children: Y("cleanup:resourceSync.setUpLibrary")
			})
		]
	});
}
function Yn({ tool: e, toast: t, failure: n, writeAccess: r }) {
	let i = (e) => t(e), a;
	switch (e) {
		case "organize":
			a = /* @__PURE__ */ (0, $.jsx)(On, {
				toast: i,
				failure: n
			});
			break;
		case "resource-sync":
			a = /* @__PURE__ */ (0, $.jsx)(Jn, {
				toast: t,
				writeAccess: r
			});
			break;
		case "orphan-records":
			a = /* @__PURE__ */ (0, $.jsx)(In, { toast: i });
			break;
		case "media-repair":
			a = /* @__PURE__ */ (0, $.jsx)(dn, { toast: i });
			break;
		case "links":
			a = /* @__PURE__ */ (0, $.jsx)(yn, {});
			break;
		case "batch-delete": a = /* @__PURE__ */ (0, $.jsx)(zn, { toast: i });
	}
	return /* @__PURE__ */ (0, $.jsx)(nn, { children: a });
}
// src/react/data-cleanup/data-cleanup-page.tsx
function Xn(e, t) {
	return e.data === void 0 ? e.isError ? {
		figure: Y("cleanup:overview.loadFailed"),
		state: "error"
	} : {
		figure: Y("cleanup:overview.loading"),
		state: "loading"
	} : t(e.data);
}
function Zn({ section: e, label: t, icon: n, accent: r, value: i, open: a }) {
	return /* @__PURE__ */ (0, $.jsx)(Ce, {
		onPress: () => a(e),
		busy: i.state === "loading",
		attrs: {
			"data-cleanup-go": e,
			"data-entry-state": i.state
		},
		children: /* @__PURE__ */ (0, $.jsx)(Z, {
			label: t,
			icon: n,
			accent: r,
			figure: i.figure,
			meta: i.meta
		})
	});
}
function Qn({ tool: e, navigate: t }) {
	let n = J(e.icon);
	return /* @__PURE__ */ (0, $.jsx)(cn, {
		label: e.title,
		icon: n,
		summary: e.description,
		attributes: { "data-cleanup-tool": e.key },
		onOpen: () => t(e.path + location.search)
	});
}
var $n = J("square-check-big"), er = J("sparkles"), tr = J("file-stack"), nr = J("file-archive"), rr = J("trash"), ir = () => {
	for (let e of [
		V,
		de,
		m,
		w
	]) q.invalidateQueries({
		queryKey: e,
		exact: !0
	});
};
function ar({ toast: e, open: t, navigate: n }) {
	let r = X({
		queryKey: V,
		queryFn: ({ signal: e }) => ft(e)
	}), i = X({
		queryKey: de,
		queryFn: ({ signal: e }) => ct(e)
	}), a = X({
		queryKey: m,
		queryFn: ({ signal: e }) => Qe(e)
	}), o = X({
		queryKey: w,
		queryFn: ({ signal: e }) => $e(e)
	}), u = X({
		queryKey: Te,
		queryFn: ({ signal: e }) => pt(e)
	});
	return (0, Q.useEffect)(() => {
		let e = c[location.hash];
		e && Tt.replace(e + location.search);
	}, []), /* @__PURE__ */ (0, $.jsxs)(nn, { children: [
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-pending",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(_e, {
				id: "cleanup-pending",
				children: Y("cleanup:overview.needsAttention")
			}), /* @__PURE__ */ (0, $.jsxs)("div", {
				className: ge,
				children: [
					/* @__PURE__ */ (0, $.jsx)(Zn, {
						section: "review",
						label: Y("cleanup:overview.review"),
						icon: $n,
						accent: 0,
						open: t,
						value: Xn(r, It)
					}),
					/* @__PURE__ */ (0, $.jsx)(Zn, {
						section: "duplicates",
						label: Y("cleanup:overview.duplicates"),
						icon: tr,
						accent: 1,
						open: t,
						value: Xn(a, (e) => Number(e.total || 0) ? {
							figure: Y("cleanup:overview.duplicateGroups", { count: Number(e.total) }),
							meta: [Y("cleanup:overview.duplicateFiles", { files: Number(e.files || 0).toLocaleString() }), Y("cleanup:overview.reclaimable", { size: ht(e.reclaimable || 0) })].join(" · ")
						} : {
							figure: Y("cleanup:overview.duplicateGroups", { count: 0 }),
							meta: Y("cleanup:overview.noDuplicates")
						})
					}),
					/* @__PURE__ */ (0, $.jsx)(Zn, {
						section: "ads",
						label: Y("cleanup:overview.junkFiles"),
						icon: nr,
						accent: 2,
						open: t,
						value: Xn(o, (e) => ({
							figure: Y("cleanup:overview.junkUndecided", { count: Number(e.pending_total || 0) }),
							meta: yt(e)
						}))
					}),
					/* @__PURE__ */ (0, $.jsx)(Zn, {
						section: "quality",
						label: Y("cleanup:overview.hdUpgrades"),
						icon: er,
						accent: 3,
						open: t,
						value: Xn(i, (e) => ({ figure: Y("cleanup:overview.upgradesPending", { count: Number(e.total || 0) }) }))
					}),
					/* @__PURE__ */ (0, $.jsx)(Zn, {
						section: "trash",
						label: Y("cleanup:overview.trash"),
						icon: rr,
						accent: 4,
						open: t,
						value: Xn(u, (e) => ({
							figure: Y("cleanup:overview.trashCount", { count: Number(e.total || 0) }),
							meta: e.total ? Y("cleanup:overview.trashSize", { size: ht(e.bytes || 0) }) : Y("cleanup:overview.trashEmptyHint")
						}))
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, $.jsx)("div", {
			id: "libraryProcessing",
			className: "scroll-mt-20",
			children: /* @__PURE__ */ (0, $.jsx)(k, {
				toast: (t) => e(t),
				onComplete: ir
			})
		}),
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-maintenance",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(_e, {
				id: "cleanup-maintenance",
				children: Y("cleanup:overview.maintenanceSection")
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: s,
				children: l.filter((e) => e.key !== "batch-delete").map((e) => /* @__PURE__ */ (0, $.jsx)(Qn, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		}),
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-deletion",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(_e, {
				id: "cleanup-deletion",
				children: Y("cleanup:overview.deletionSection")
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: s,
				children: l.filter((e) => e.key === "batch-delete").map((e) => /* @__PURE__ */ (0, $.jsx)(Qn, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		})
	] });
}
export { ar as DataCleanupPage, Yn as DataCleanupToolPage };

//# debugId=5f184ec9-2215-4804-91ef-c096136a0d95