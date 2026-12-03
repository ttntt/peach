(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "adf004aa-72af-4469-9813-a11e35dc8e8e", e._sentryDebugIdIdentifier = "sentry-dbid-adf004aa-72af-4469-9813-a11e35dc8e8e");
	} catch {}
})();
import { AnimatedNumber as e, BATCH_DELETE_TEXT as t, BC as n, Button as r, ButtonLink as i, CLEANUP_ENTRY as a, CLEANUP_ENTRY_GRID as o, CLEANUP_HASH_REDIRECTS as s, CLEANUP_TOOLS as c, Chip as l, ColumnFilterAvatar as u, DIRECTORY_TEMPLATE_ERROR as d, DUPLICATES_KEY as f, DataTable as p, Fieldset as m, FieldsetTitle as ee, IDLE_REPAIR as h, IconButton as g, ImageWithFallback as _, IndexSearch as v, Input as y, JUNK_KEY as b, LEGACY_AVATAR_IMG as x, LINKS_KEY as S, LINK_CHECK_KEY as te, LINK_KINDS as C, LINK_PRUNE_KEY as ne, LOC as re, LibraryLabel as w, LibraryProcessingCard as T, M6 as ie, MEDIA_REPAIR_KEY as E, MEDIA_REPAIR_URL as ae, MEDIA_SOURCES_KEY as D, MEDIA_SOURCE_ICONS as oe, Note as O, ORGANIZE_KEY as k, ORGANIZE_PARAMETER_HINT as se, ORGANIZE_SCOPE_HINT as ce, ORGANIZE_TEXT as A, ORPHAN_RECORDS_KEY as le, ORPHAN_RECORDS_TEXT as ue, PERFORMER_DELETE_KEY as j, PLAIN_STAT_STRIP as de, PlainStat as M, Progress as fe, QUALITY_GOALS_KEY as N, QueryErrorNote as P, RECORD_LABELS as pe, REPAIR_CARD_TEXT as F, REPAIR_LIBRARIES_KEY as me, RESOURCE_APPLY_KEY as he, RESOURCE_SCAN_KEY as I, RESOURCE_SYNC_TEXT as L, RESULT_PANEL as R, RESULT_SECTION as ge, REVIEW_COUNTS_KEY as z, SOURCE_LABELS as _e, SectionHeading as B, Select as ve, SelectItem as ye, SiteMark as V, SourceLabel as be, SourceMark as xe, StatusLabel as H, TRASH_KEY as Se, TaskProgress as Ce, Wt as we, __toESM as Te, activityKind as Ee, apiSend as De, applyConfirmText as U, applyLeftovers as Oe, applyPlanText as W, applyText as ke, attachOrphan as Ae, baseName as je, busyProps as G, candidateText as Me, checkLine as Ne, cleanupToolSkeletonHtml as Pe, codedText as Fe, confirmModal as Ie, cx as Le, dZ as Re, deletePerformerVideos as ze, entityDisplayName as Be, entityFaceImg as Ve, entityPath as He, errorMessage as K, esc as Ue, fetchDeletePerformers as We, fetchDeletePlan as Ge, fetchDuplicates as Ke, fetchJunkSummary as qe, fetchLinkCheck as Je, fetchLinkPrune as Ye, fetchLinkStats as Xe, fetchMediaRepair as Ze, fetchMediaSources as Qe, fetchOrganize as $e, fetchOrganizeExample as et, fetchOrphanRecords as tt, fetchQualityGoals as nt, fetchRepairLibraries as rt, fetchResourceApply as it, fetchResourceScan as at, fetchReviewCounts as ot, fetchTrashSummary as st, firstGrapheme as ct, fmtSize as lt, hasChanges as ut, hasResourceRoots as dt, jobText as q, junkBreakdown as ft, ks as pt, linkLabel as mt, missingToolText as ht, organizeOutcome as gt, peachHistory$1 as _t, pickOrganizeFolder as vt, plainStatClass as yt, planSummary as bt, previewOrganize as xt, pruneText as St, purgeCount as Ct, purgeOrphan as wt, queryClient as J, recordsText as Tt, rememberTemplates as Et, require_jsx_runtime as Dt, require_react as Ot, reviewSummary as kt, runBulkAction as At, scanLine as jt, serverLabel as Mt, sourceMeta as Nt, spriteGlyph as Y, stageText as Pt, startLinkCheck as Ft, startLinkPrune as It, startOrganize as Lt, startResourceApply as Rt, startResourceScan as zt, statusLine as Bt, t as X, useAction as Vt, useBackgroundJob as Ht, useEntityNames as Ut, useMutation as Wt, useOrderedLibraries as Gt, useQuery as Z, withOrganizeJob as Kt } from "./peach-app.js";
import { Page as qt } from "./peach-app.page-QAncjzM1.js";
import { ErrorExcerpt as Jt } from "./peach-app.error-excerpt-Ugft6I5o.js";
import { FolderSearchIcon as Yt } from "./peach-app.folder-rows-CDuIppaT.js";
import { ConnectionStatus as Xt } from "./peach-app.connection-status-BrXhLGSm.js";
// src/react/data-cleanup/cleanup-entry-card.tsx
var Q = /* @__PURE__ */ Te(Ot(), 1), $ = Dt(), Zt = Y("chevron-right");
function Qt({ label: e, icon: t, summary: n, detail: r, state: i, attributes: o, onOpen: s }) {
	return /* @__PURE__ */ (0, $.jsxs)("button", {
		type: "button",
		...o,
		className: a.face,
		onClick: s,
		"data-entry-state": i,
		"aria-busy": i === "loading" || void 0,
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				"aria-hidden": !0,
				className: a.icon,
				children: /* @__PURE__ */ (0, $.jsx)(t, {
					"aria-hidden": !0,
					className: "size-5"
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("span", {
				className: a.body,
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: a.title,
						children: e
					}),
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: Le(a.summary, i === "error" && "text-text-error-primary"),
						children: n
					}),
					r ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: a.detail,
						children: r
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)(Zt, {
				"aria-hidden": !0,
				className: a.arrow
			})
		]
	});
}
// src/react/media-repair/media-repair-card.tsx
var $t = (e) => oe[e] || e, en = (e) => J.setQueryData(E, e);
function tn({ toast: e = () => {} }) {
	let t = Ht({
		queryKey: E,
		queryFn: ({ signal: e }) => Ze(e),
		start: (e) => De(ae, {
			library: e,
			restart: !0
		}),
		onFinish: (t) => {
			t.status === "complete" && !t.failed && !t.missing_tool && e(t.repaired ? X("cleanup:mediaRepair.repaired", { count: t.repaired }) : X("cleanup:mediaRepair.nothingToRepair"));
		}
	}), n = Z({
		queryKey: me,
		queryFn: ({ signal: e }) => rt(e)
	}), [i, a] = (0, Q.useState)(""), o = Vt(), s = t.job ?? h, c = Gt(n.data ?? [], (e) => e.id), l = s.status === "running", u = c.find((e) => e.id === (l ? s.library : i)) ?? c.find((e) => e.id === s.library) ?? c[0], d = () => {
		u && Ie({
			title: X("cleanup:mediaRepair.confirmTitle", { name: u.name }),
			body: [X("cleanup:mediaRepair.body"), ...u.metered ? [X("cleanup:mediaRepair.meteredWarning")] : []].join(X("cleanup:shared.sentenceGap")),
			confirmLabel: X("cleanup:mediaRepair.confirm"),
			onConfirm: async () => {
				await t.start.mutateAsync(u.id);
			}
		});
	}, f = () => void o.run("stop", (e) => De(ae, { stop: !0 }, "POST", e), en), p = t.outcome, g = Bt(l ? s : p ?? h), _ = o.error || q(p, "error") || (t.query.error ? X("cleanup:mediaRepair.statusUnavailable") : "");
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, $.jsx)(m, {
			layout: "split",
			label: X("cleanup:tools.mediaRepair"),
			footer: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(ve, {
				"aria-label": X("cleanup:mediaRepair.library"),
				prefix: X("cleanup:mediaRepair.library"),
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
					children: /* @__PURE__ */ (0, $.jsx)(w, { library: {
						id: e.id,
						name: e.name,
						icon: $t(e.icon)
					} })
				}, e.id))
			}), l ? /* @__PURE__ */ (0, $.jsx)(r, {
				onClick: f,
				...G(o.busy === "stop"),
				children: X("cleanup:shared.stop")
			}) : /* @__PURE__ */ (0, $.jsx)(r, {
				onClick: d,
				disabled: !u,
				children: X("cleanup:mediaRepair.start")
			})] }),
			children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsx)(ee, { children: X("cleanup:tools.mediaRepair") }),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: F
					}),
					l && s.total ? /* @__PURE__ */ (0, $.jsx)(fe, {
						label: X("cleanup:mediaRepair.progress"),
						value: s.checked,
						max: s.total
					}) : null,
					g ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "status",
						className: "text-caption-1-regular text-text-secondary",
						children: g
					}) : null
				]
			})
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			"aria-live": "polite",
			className: "flex flex-col gap-4 empty:hidden",
			children: [
				p?.status === "complete" && p.missing_tool ? /* @__PURE__ */ (0, $.jsx)(O, {
					tone: "warning",
					title: X("cleanup:mediaRepair.missingTool"),
					action: /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						onClick: t.dismiss,
						children: X("cleanup:mediaRepair.dismiss")
					}),
					children: ht(p)
				}) : null,
				n.isError ? /* @__PURE__ */ (0, $.jsx)(P, {
					titleKey: "cleanup:mediaRepair.librariesUnavailable",
					query: n
				}) : null,
				_ ? /* @__PURE__ */ (0, $.jsx)(O, {
					tone: "error",
					children: _
				}) : null
			]
		})]
	});
}
// src/react/data-cleanup/link-check-icon.tsx
function nn({ className: e }) {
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
var rn = Y("rotate-cw"), an = X("cleanup:links.goneHint"), on = X("cleanup:links.unclearHint"), sn = X("cleanup:links.pruneHint"), cn = (e) => Number(e || 0).toLocaleString();
function ln({ label: e, value: t, note: n }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-0.5",
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: e
			}),
			/* @__PURE__ */ (0, $.jsx)("b", {
				className: "text-title-2-medium tabular-nums text-text-primary",
				children: t
			}),
			n ? /* @__PURE__ */ (0, $.jsx)("small", {
				className: "text-caption-1-regular text-text-secondary",
				children: n
			}) : null
		]
	});
}
function un({ title: e, items: t, hint: r, picked: i, onPick: a, actions: o, controls: s, retry: c, retrying: l, footer: d, confirmed: f = !1 }) {
	if (!t.length) return null;
	let m = [
		{
			id: "entity",
			label: X("cleanup:links.columnEntry"),
			width: 180,
			min: 128,
			value: (e) => e.entity,
			filter: {
				values: (e) => e.entity,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(u, {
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
				href: e.entity_id && e.entity_kind ? He(e.entity_kind, e.entity, e.entity_id) : void 0,
				"data-link-identity": "",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					"data-link-avatar": "",
					className: `relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-primary ${x}`,
					"aria-hidden": !0,
					dangerouslySetInnerHTML: { __html: `<span>${Ue(ct(e.entity))}</span>` + Ve({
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
			label: X("cleanup:shared.type"),
			width: 128,
			value: (e) => C[e.link_kind] || e.link_kind,
			filter: {
				values: (e) => e.link_kind,
				option: (e) => ({ label: C[e] || e })
			},
			render: (e) => C[e.link_kind] || e.link_kind
		},
		{
			id: "label",
			label: X("cleanup:links.columnName"),
			min: 128,
			value: (e) => mt(e.label),
			filter: {
				values: (e) => mt(e.label) || new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(V, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				className: "flex min-w-24 items-center gap-2",
				"data-link-name": "",
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: mt(e.label) || new URL(e.url).hostname
				})
			})
		},
		{
			id: "note",
			label: X("cleanup:links.columnResult"),
			width: 320,
			min: 192,
			value: (e) => e.note,
			filter: { values: (e) => Mt(e.note_code ?? "", e.note, e.note_params) },
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "min-w-0 w-full",
				"data-link-result": f ? "gone" : "unclear",
				children: [/^(?:HTTP\s+)?[1-5]\d{2}$/.test(e.note.trim()) ? /* @__PURE__ */ (0, $.jsx)(H, {
					tone: f || /^(?:HTTP\s+)?5\d{2}$/.test(e.note.trim()) ? "error" : "warning",
					"data-link-code": "",
					children: e.note.trim()
				}) : /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col items-start gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(H, {
						tone: f ? "error" : "warning",
						children: X(f ? "cleanup:links.dead" : "cleanup:links.inconclusive")
					}), /* @__PURE__ */ (0, $.jsx)(Jt, {
						text: Mt(e.note_code ?? "", e.note, e.note_params),
						className: "tabular-nums text-text-secondary"
					})]
				}), !f && e.temporary && e.attempts ? /* @__PURE__ */ (0, $.jsx)("span", {
					"data-link-rechecked": "",
					className: "mt-1 block text-body-2-regular text-text-secondary",
					children: X("cleanup:links.rechecked", { count: e.attempts })
				}) : null]
			})
		},
		{
			id: "url",
			label: X("cleanup:links.columnUrl"),
			width: 360,
			min: 180,
			value: (e) => e.url,
			filter: {
				values: (e) => new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(V, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("a", {
				href: e.url,
				target: "_blank",
				rel: "noopener noreferrer",
				title: e.url,
				"data-link-address": "",
				className: "flex min-w-0 items-center gap-1 text-text-secondary hover:text-text-primary",
				children: [
					/* @__PURE__ */ (0, $.jsx)(V, { linkId: e.id }),
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-middle-truncate": !0,
						"data-external-link-label": "",
						className: "min-w-0 truncate",
						children: e.url
					}),
					/* @__PURE__ */ (0, $.jsx)(we, {
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: ge,
		"data-link-results": f ? "gone" : "unclear",
		children: /* @__PURE__ */ (0, $.jsx)(p, {
			preferenceId: f ? "links-dead" : "links-unreached",
			label: e,
			items: t,
			columns: m,
			rowId: (e) => String(e.id),
			description: r,
			unit: X("cleanup:links.unit"),
			panel: !1,
			footerActions: d,
			rowLabel: (e) => X("cleanup:links.rowLabel", {
				entity: e.entity,
				link: mt(e.label) || e.url
			}),
			selected: i.map(String),
			onSelected: (e) => a(e.map(Number)),
			contextOperations: (e) => [{
				id: "copy",
				label: X("cleanup:links.copyLink"),
				icon: n,
				run: () => navigator.clipboard.writeText(e.url)
			}, ...c ? [{
				id: "retry",
				label: X("manage:shared.retryNow"),
				icon: Re,
				disabled: l,
				run: () => c(e.id)
			}] : []],
			actions: (e) => o?.(e) ?? [],
			controls: () => s
		})
	});
}
function dn() {
	let t = Z({
		queryKey: S,
		queryFn: ({ signal: e }) => Xe(e)
	}), [n, a] = (0, Q.useState)([]), [o, s] = (0, Q.useState)([]), c = Ht({
		queryKey: ne,
		queryFn: ({ signal: e }) => Ye(e),
		start: It,
		onFinish: () => {
			J.invalidateQueries({
				queryKey: S,
				exact: !0
			}), J.invalidateQueries({
				queryKey: te,
				exact: !0
			});
		}
	}), u = Ht({
		queryKey: te,
		queryFn: ({ signal: e }) => Je(e),
		start: Ft,
		onStarted: () => {
			c.dismiss(), a([]), s([]);
		}
	}), d = u.job, f = d?.check_id ?? "";
	(0, Q.useEffect)(() => {
		a([]), s([]);
	}, [f]);
	let p = u.running || u.start.isPending, h = c.running || c.start.isPending, g = c.running ? c.job : void 0, _ = !!u.job && !!c.job, v = d?.status === "complete", y = d?.gone ?? [], b = d?.unclear ?? [], x = v ? b : [], re = x.filter((e) => n.includes(e.id)).map((e) => e.id), w = t.data, T = (w?.top_hosts ?? []).slice(0, 3), E = (e) => {
		!_ || p || e && !e.length || u.start.mutate(e ? {
			retry: e,
			checkId: f
		} : {});
	}, ae = (e, t = !1) => ({
		key: t ? "prune-all" : "prune",
		label: e,
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: X("cleanup:links.deleteDead"),
			danger: !0,
			body: X("cleanup:links.deleteDeadBody", { count: e.length })
		}),
		run: async (e) => {
			await c.start.mutateAsync({
				checkId: f,
				ids: t ? void 0 : e.map((e) => e.id)
			});
		},
		receipt: () => ""
	}), D = { receipt: () => {} }, oe = () => {
		_ && !h && y.length && At(ae(X("cleanup:links.deleteDead"), !0), y, D);
	}, k = h || c.start.isError ? null : c.outcome, se = u.start.error ?? c.start.error, ce = null, A = null;
	if (k?.status === "failed") A = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:links.pruneIncomplete"),
		action: /* @__PURE__ */ (0, $.jsx)(i, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: X("shell:routeTitle.tasks")
			})
		}),
		children: q(k, "error") || X("cleanup:links.checkTaskLog")
	});
	else if (k && !y.length && !b.length) A = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "success",
		title: X("cleanup:links.pruneDone"),
		children: St(k)
	});
	else if (se) A = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:links.checkFailed"),
		children: K(se)
	});
	else if (u.query.isError) A = /* @__PURE__ */ (0, $.jsx)(P, {
		titleKey: "cleanup:links.checkStatusFailed",
		query: u.query
	});
	else if (d?.status === "failed") A = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:links.checkFailed"),
		action: /* @__PURE__ */ (0, $.jsx)(i, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: X("shell:routeTitle.tasks")
			})
		}),
		children: q(d, "error") || X("cleanup:links.checkTaskLog")
	});
	else if (d && d.status !== "idle") {
		let t = Ne(d);
		ce = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [d.status === "running" ? /* @__PURE__ */ (0, $.jsx)(Ce, {
			embedded: !0,
			kind: Ee("link-check"),
			label: t,
			labelContent: d.total ? /* @__PURE__ */ (0, $.jsx)(e, { value: t }) : t,
			value: Math.min(d.checked || 0, d.total || 0),
			total: d.total
		}) : null, h ? /* @__PURE__ */ (0, $.jsx)(Ce, {
			embedded: !0,
			kind: Ee("link-prune"),
			label: q(g) || X("cleanup:links.pruning"),
			value: g?.checked,
			total: g?.total
		}) : null] });
		let i = X("cleanup:links.retrySelected", { count: re.length });
		A = v || y.length || b.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: R,
			children: [
				k?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(O, {
					tone: "success",
					title: X("cleanup:links.pruneDone"),
					children: St(k)
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(un, {
					title: X("cleanup:links.dead"),
					items: y,
					hint: an,
					picked: o,
					onPick: s,
					confirmed: !0,
					footer: v && y.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("p", {
						className: "mr-auto min-w-0 text-caption-1-regular text-text-secondary",
						children: sn
					}), /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						...G(h),
						onClick: oe,
						children: X("cleanup:links.deleteDeadCount", { count: y.length })
					})] }) : null,
					actions: (e) => [{
						action: ae(X("cleanup:links.deleteSelected", { count: e.length })),
						items: e,
						host: D,
						disabled: !v || h,
						rowAction: {
							label: X("cleanup:links.deleteDead"),
							icon: ie
						}
					}]
				}),
				/* @__PURE__ */ (0, $.jsx)(un, {
					title: X("cleanup:links.unreached"),
					items: b,
					hint: on,
					picked: n,
					onPick: a,
					retry: v ? (e) => E([e]) : void 0,
					retrying: p,
					footer: x.length ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						leadingIcon: rn,
						...G(p),
						onClick: () => E(x.map((e) => e.id)),
						children: X("cleanup:links.retryAll", { count: x.length })
					}) : null,
					controls: x.length ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						leadingIcon: rn,
						disabled: !re.length,
						...G(p),
						onClick: () => E(re),
						children: i
					}) : null
				}),
				v && !y.length && !b.length ? /* @__PURE__ */ (0, $.jsx)("p", {
					className: `${ge} text-body-regular text-notification-success-foreground`,
					children: X("cleanup:links.allReachable")
				}) : null
			]
		}) : null;
	}
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "link-manager",
		"aria-labelledby": "link-manager-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: [/* @__PURE__ */ (0, $.jsxs)(m, {
			layout: "stack",
			labelledBy: "link-manager-title",
			footer: /* @__PURE__ */ (0, $.jsx)(r, {
				"data-link-check": "",
				leadingIcon: nn,
				disabled: !_,
				...G(p),
				onClick: () => E(),
				children: X(p ? "cleanup:links.checking" : v ? "cleanup:links.checkAgain" : "cleanup:links.checkLinks")
			}),
			children: [
				/* @__PURE__ */ (0, $.jsx)(ee, {
					id: "link-manager-title",
					gap: "small",
					children: X("cleanup:tools.links")
				}),
				c.query.isError ? /* @__PURE__ */ (0, $.jsx)(P, {
					titleKey: "cleanup:links.pruneStatusFailed",
					query: c.query
				}) : null,
				t.isError ? /* @__PURE__ */ (0, $.jsx)(P, {
					titleKey: "cleanup:links.statsLoadFailed",
					query: t
				}) : w ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "link-stat-grid mt-4 gap-x-8 gap-y-3",
					children: [/* @__PURE__ */ (0, $.jsx)(ln, {
						label: X("cleanup:links.totalLinks"),
						value: cn(w.total),
						note: X("cleanup:links.entitySpread", { count: Number(w.entities || 0) })
					}), Object.entries(w.by_kind ?? {}).map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(ln, {
						label: C[e] || e,
						value: cn(t)
					}, e))]
				}), T.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "mt-4 flex min-w-0 flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, $.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: X("cleanup:links.topSites")
					}), /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-w-0 flex-wrap gap-x-5 gap-y-2",
						children: T.map(([e, t]) => /* @__PURE__ */ (0, $.jsxs)("span", {
							"data-top-host": "",
							className: "inline-flex min-w-0 max-w-full items-center gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsxs)("a", {
								href: `https://${e}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex min-w-0 items-center gap-1.5 text-body-2-medium text-text-primary",
								children: [
									/* @__PURE__ */ (0, $.jsx)(V, { linkId: w.top_host_link_ids?.[e] }),
									/* @__PURE__ */ (0, $.jsx)("span", {
										className: "min-w-0 wrap-anywhere",
										children: e
									}),
									/* @__PURE__ */ (0, $.jsx)(we, {
										"aria-hidden": !0,
										className: "size-(--icon-inline) shrink-0"
									})
								]
							}), /* @__PURE__ */ (0, $.jsx)(l, {
								variant: "caption",
								color: "neutral",
								children: /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums",
									children: cn(t)
								})
							})]
						}, e))
					})]
				}) : null] }) : null,
				/* @__PURE__ */ (0, $.jsx)("div", {
					"aria-live": "polite",
					className: "mt-4 flex flex-col gap-3 empty:hidden",
					children: ce
				})
			]
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			"aria-live": "polite",
			className: "empty:hidden",
			children: A
		})]
	});
}
// src/react/data-cleanup/organize-card.tsx
var fn = {
	output_root: "",
	skip_dirs: [],
	only_dirs: [],
	prefix_min_count: 0,
	collision: "skip"
}, pn = (e, t, n) => {
	let r = [
		n.output_root ? X("cleanup:organize.ruleOutputRoot", { root: n.output_root }) : "",
		n.skip_dirs.length ? X("cleanup:organize.ruleSkipDirs", { count: n.skip_dirs.length }) : "",
		n.only_dirs.length ? X("cleanup:organize.ruleOnlyDirs", { count: n.only_dirs.length }) : "",
		n.prefix_min_count > 0 ? X("cleanup:organize.rulePrefix", { count: n.prefix_min_count }) : "",
		n.collision === "suffix" ? X("cleanup:organize.ruleCollisionSuffix") : X("cleanup:organize.ruleCollisionSkip")
	].filter(Boolean);
	return (t ? X("cleanup:organize.applyBodyPath", {
		name: e,
		path: t
	}) : X("cleanup:organize.applyBodyAll", { name: e })) + (r.length ? X("cleanup:organize.applyRules", { rules: r.join(X("cleanup:organize.ruleGap")) }) : "");
}, mn = X("cleanup:organize.rollbackBody"), hn = 8;
function gn(e) {
	return e.split(/[,，;\n\r]+/).map((e) => e.trim()).filter(Boolean);
}
function _n(e) {
	return (e || []).join(", ");
}
function vn(e, t) {
	return e === "skip" ? X("cleanup:organize.collisionSkip") : e === "suffix" ? X("cleanup:organize.collisionSuffix") : t;
}
function yn({ plan: e }) {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("ol", {
		className: "mt-2 flex min-w-0 flex-col gap-1",
		children: e.rows.slice(0, hn).map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
			className: "flex min-w-0 items-center gap-2 text-caption-1-regular text-text-secondary",
			children: [
				/* @__PURE__ */ (0, $.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.current_path,
					className: "min-w-0 truncate",
					children: je(e.current_path)
				}),
				/* @__PURE__ */ (0, $.jsx)("span", {
					"aria-hidden": !0,
					children: "→"
				}),
				/* @__PURE__ */ (0, $.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.target_path,
					className: "min-w-0 truncate text-text-primary",
					children: je(e.target_path)
				})
			]
		}, e.current_path))
	}), e.truncated || e.rows.length > hn ? /* @__PURE__ */ (0, $.jsx)("p", {
		className: "text-caption-1-regular text-text-secondary",
		children: X("cleanup:organize.planTruncated")
	}) : null] });
}
function bn({ toast: e, failure: t }) {
	let n = Z({
		queryKey: k,
		queryFn: ({ signal: e }) => $e(e)
	}).data, i = n?.locations ?? [], [a, o] = (0, Q.useState)(""), s = i.some((e) => e.location === a) ? a : i[0]?.location ?? "", c = n?.templates?.[s], [l, u] = (0, Q.useState)(null), f = l?.location === s ? l : {
		location: s,
		file: c?.file ?? "",
		dir: c?.dir ?? ""
	}, p = (e) => {
		u({
			...f,
			...e
		}), I.reset();
	}, h = n?.organize_rules?.defaults ?? fn, [_, v] = (0, Q.useState)(null), b = _ ?? h, [x, S] = (0, Q.useState)(null), [te, C] = (0, Q.useState)(null), ne = x ?? _n(b.skip_dirs), w = te ?? _n(b.only_dirs), T = (e) => {
		v({
			...b,
			...e
		}), "skip_dirs" in e && S(null), "only_dirs" in e && C(null), j(null), I.reset();
	}, ie = (e) => {
		let t = e.javorg_mode ? n?.organize_rules?.preset_rules?.[e.javorg_mode] : void 0, r = {
			output_root: e.output_root ?? t?.output_root ?? "",
			skip_dirs: e.skip_dirs ?? t?.skip_dirs ?? [],
			only_dirs: e.only_dirs ?? t?.only_dirs ?? [],
			prefix_min_count: e.prefix_min_count ?? t?.prefix_min_count ?? 0,
			collision: e.collision ?? t?.collision ?? "skip"
		};
		v(r), S(null), C(null);
	}, [E, ae] = (0, Q.useState)({
		location: "",
		path: ""
	}), D = E.location === s ? E.path : "", le = (0, Q.useRef)({
		location: s,
		path: D
	});
	le.current = {
		location: s,
		path: D
	};
	let [ue, j] = (0, Q.useState)(null), de = (0, Q.useRef)(null), M = (0, Q.useRef)(null), fe = (0, Q.useRef)(null), N = Z({
		queryKey: [
			"organize-example",
			f.file,
			f.dir
		],
		queryFn: ({ signal: e }) => et(f.file, f.dir, e),
		enabled: !!n
	}), [P, pe] = (0, Q.useState)("file"), F = (0, Q.useRef)(!1), me = (0, Q.useRef)(null);
	(0, Q.useLayoutEffect)(() => {
		let e = me.current;
		if (!e) return;
		me.current = null;
		let t = (e.field === "file" ? de : M).current;
		t?.focus(), t?.setSelectionRange(e.caret, e.caret);
	});
	let he = () => ({
		location: s,
		path: D.trim(),
		file_template: f.file.trim(),
		dir_template: f.dir.trim(),
		output_root: b.output_root,
		skip_dirs: gn(ne),
		only_dirs: gn(w),
		prefix_min_count: Number(b.prefix_min_count) || 0,
		collision: b.collision || "skip"
	}), I = Wt({
		mutationFn: xt,
		onError: (e) => {
			let t = /整理路径/.test(K(e)) ? "path" : d.test(K(e)) ? "dir" : "file";
			j(t), (t === "path" ? fe : t === "dir" ? M : de).current?.focus();
		}
	}), L = Wt({
		mutationFn: ({ initial: e }) => vt(e),
		onSuccess: (e, t) => {
			e.path && t.location === le.current.location && t.path === le.current.path && (ae({
				location: t.location,
				path: e.path
			}), j(null), I.reset(), fe.current?.focus());
		}
	}), R = Ht({
		queryKey: k,
		queryFn: ({ signal: e }) => $e(e),
		start: Lt,
		jobOf: (e) => e,
		withJob: Kt,
		onStarted: () => I.reset(),
		onFinish: (n) => {
			if (J.invalidateQueries({
				queryKey: k,
				exact: !0
			}), n.status !== "complete") return;
			let { text: r, failed: i } = gt(n);
			i ? t(X("cleanup:tools.organize"), Error(X("cleanup:organize.rowsFailed", { count: i }))) : e(r.replace(/。$/, ""));
		}
	}), ge = R.running || R.start.isPending, z = R.query.error, _e = JSON.stringify(I.variables) === JSON.stringify(he()), B = _e ? I.data : void 0, V = Number(B?.counts?.change || 0), be = re[s] || s, H = (e) => {
		p(e), j(null), I.reset();
	}, Se = (e) => {
		let t = (P === "file" ? de : M).current, n = f[P], r = F.current ? t?.selectionStart ?? n.length : n.length, i = F.current ? t?.selectionEnd ?? r : r, a = `{${e}}`;
		me.current = {
			field: P,
			caret: r + a.length
		}, H({ [P]: n.slice(0, r) + a + n.slice(i) });
	}, we = () => {
		if (I.isPending || ge || !s) return;
		R.dismiss(), R.start.reset(), j(null);
		let e = gn(ne), t = gn(w);
		v({
			...b,
			skip_dirs: e,
			only_dirs: t
		}), S(null), C(null), I.mutate({
			...he(),
			skip_dirs: e,
			only_dirs: t
		});
	}, Te = () => {
		let e = I.variables;
		e && B && V && Ie({
			title: X("cleanup:tools.organize"),
			body: pn(be, e.path, {
				output_root: e.output_root || "",
				skip_dirs: e.skip_dirs || [],
				only_dirs: e.only_dirs || [],
				prefix_min_count: e.prefix_min_count || 0,
				collision: e.collision || "skip"
			}),
			confirmLabel: X("cleanup:tools.organize"),
			onConfirm: async () => {
				await R.start.mutateAsync({
					kind: "apply",
					request: e
				}), Et({
					...n?.templates ?? {},
					[e.location]: {
						file: e.file_template,
						dir: e.dir_template
					}
				});
			}
		});
	}, De = () => void Ie({
		title: X("cleanup:organize.rollbackTitle"),
		body: mn,
		confirmLabel: X("cleanup:organize.rollbackConfirm"),
		onConfirm: () => R.start.mutateAsync({ kind: "rollback" })
	}), U = null, Oe = !!V && !ge && !R.outcome && !z, W = R.job, ke = R.outcome;
	if (z) U = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: /* @__PURE__ */ (0, $.jsx)("span", {
			"data-copy-key": "cleanup.organize.statusUnavailable",
			children: X("cleanup:organize.statusUnavailable")
		}),
		action: /* @__PURE__ */ (0, $.jsx)(r, {
			size: "small",
			variant: "secondary",
			disabled: R.query.isFetching,
			onClick: () => void R.query.refetch(),
			children: X("cleanup:shared.retry")
		}),
		children: K(z)
	});
	else if (W?.status === "running") {
		let e = q(W) || Pt(W) || X("cleanup:organize.running");
		U = /* @__PURE__ */ (0, $.jsx)(Ce, {
			embedded: !0,
			kind: Ee("organize", W.stage_code),
			label: e,
			value: Math.min(W.checked || 0, W.total || 0),
			total: W.total
		});
	} else if (ke?.status === "failed") U = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:organize.incomplete"),
		children: q(ke, "error") || X("cleanup:shared.checkTaskLogFiles")
	});
	else if (ke) {
		let { text: e, failed: t } = gt(ke);
		U = /* @__PURE__ */ (0, $.jsx)(O, {
			tone: t ? "warning" : "success",
			title: X(t ? "cleanup:shared.partiallyCompleted" : "cleanup:organize.result"),
			children: e
		});
	} else R.start.isError ? U = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:organize.failed"),
		children: K(R.start.error)
	}) : I.isPending ? U = /* @__PURE__ */ (0, $.jsx)(Ce, {
		embedded: !0,
		kind: Ee("organize", "organize.checkingPlan"),
		label: X("cleanup:organize.checkingPlan")
	}) : I.isError && _e ? U = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:organize.previewFailed"),
		children: K(I.error)
	}) : B && (U = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(O, {
		tone: "neutral",
		title: X("cleanup:organize.previewResult"),
		children: bt(B)
	}), V ? /* @__PURE__ */ (0, $.jsx)(yn, { plan: B }) : null] }));
	let Ae = n?.organize_rules?.collisions ?? [{
		id: "skip",
		label: X("cleanup:organize.collisionSkip")
	}, {
		id: "suffix",
		label: X("cleanup:organize.collisionSuffix")
	}];
	return /* @__PURE__ */ (0, $.jsxs)(m, {
		layout: "stack",
		id: "organize",
		labelledBy: "cleanup-organize-title",
		attributes: { "data-cleanup-organize": "" },
		footer: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			n?.last_batch ? /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				disabled: !!z,
				...G(ge),
				onClick: De,
				children: X("cleanup:organize.rollbackLastBatch")
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: Oe ? "secondary" : "primary",
				disabled: !i.length || ge || !!z,
				...G(I.isPending),
				onClick: we,
				children: X("cleanup:organize.preview")
			}),
			Oe ? /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "primary",
				onClick: Te,
				children: X("cleanup:organize.apply")
			}) : null
		] }),
		children: [
			/* @__PURE__ */ (0, $.jsx)(ee, {
				id: "cleanup-organize-title",
				gap: "medium",
				children: X("cleanup:organize.title")
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: A
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "mt-3 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"data-organize-scope": !0,
						className: "flex min-w-0 flex-wrap items-start gap-2",
						children: [i.length ? /* @__PURE__ */ (0, $.jsx)(ve, {
							"aria-label": X("cleanup:organize.storageLabel"),
							prefix: X("cleanup:organize.storagePrefix"),
							className: "w-fit min-w-25",
							selectedKey: s || null,
							onSelectionChange: (e) => {
								e !== null && (o(String(e)), ae({
									location: String(e),
									path: ""
								}), j(null), I.reset(), L.reset(), F.current = !1);
							},
							children: i.map((e) => /* @__PURE__ */ (0, $.jsxs)(ye, {
								id: e.location,
								textValue: re[e.location] || e.location,
								children: [/* @__PURE__ */ (0, $.jsx)(xe, { mark: oe[e.location] || "database" }), re[e.location] || e.location]
							}, e.location))
						}) : null, /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex min-w-0 basis-64 flex-1 items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(y, {
								"aria-label": X("cleanup:organize.pathLabel"),
								className: "min-w-0 flex-1",
								placeholder: X("cleanup:organize.pathPlaceholder"),
								name: "organize-path",
								autoComplete: "off",
								spellCheck: "false",
								value: D,
								ref: fe,
								isInvalid: ue === "path",
								onChange: (e) => {
									ae({
										location: s,
										path: e
									}), j(null), I.reset(), L.reset();
								}
							}), /* @__PURE__ */ (0, $.jsx)(g, {
								icon: Yt,
								"aria-label": X("cleanup:organize.choosePath"),
								...G(L.isPending),
								onClick: () => L.mutate({
									initial: D || i.find((e) => e.location === s)?.roots[0] || "",
									location: s,
									path: D
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: ce
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: X("cleanup:organize.codeRulesHint")
					}),
					L.isError ? /* @__PURE__ */ (0, $.jsxs)(O, {
						tone: "error",
						title: X("cleanup:organize.pickerFailed"),
						children: [K(L.error), X("cleanup:organize.pickerFallback")]
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(y, {
						label: X("cleanup:organize.fileTemplate"),
						placeholder: "{code}[ {title}]",
						value: f.file,
						ref: de,
						spellCheck: "false",
						isInvalid: ue === "file",
						onFocus: () => {
							pe("file"), F.current = !0;
						},
						onChange: (e) => H({ file: e })
					}),
					/* @__PURE__ */ (0, $.jsx)(y, {
						label: X("cleanup:organize.dirTemplate"),
						placeholder: X("cleanup:organize.dirTemplatePlaceholder"),
						value: f.dir,
						ref: M,
						spellCheck: "false",
						isInvalid: ue === "dir",
						onFocus: () => {
							pe("dir"), F.current = !0;
						},
						onChange: (e) => H({ dir: e })
					}),
					/* @__PURE__ */ (0, $.jsx)(y, {
						label: X("cleanup:organize.outputRoot"),
						placeholder: X("cleanup:organize.outputRootPlaceholder"),
						value: b.output_root,
						spellCheck: "false",
						onChange: (e) => T({ output_root: e })
					}),
					/* @__PURE__ */ (0, $.jsx)(y, {
						label: X("cleanup:organize.skipDirs"),
						placeholder: X("cleanup:organize.skipDirsPlaceholder"),
						value: ne,
						spellCheck: "false",
						onChange: (e) => {
							S(e), I.reset();
						},
						onBlur: () => T({ skip_dirs: gn(ne) })
					}),
					/* @__PURE__ */ (0, $.jsx)(y, {
						label: X("cleanup:organize.onlyDirs"),
						placeholder: X("cleanup:organize.onlyDirsPlaceholder"),
						value: w,
						spellCheck: "false",
						onChange: (e) => {
							C(e), I.reset();
						},
						onBlur: () => T({ only_dirs: gn(w) })
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-start gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)(y, {
							label: X("cleanup:organize.prefixThreshold"),
							className: "w-40",
							placeholder: X("cleanup:organize.prefixThresholdPlaceholder"),
							value: String(b.prefix_min_count ?? 0),
							spellCheck: "false",
							onChange: (e) => {
								let t = e.replace(/[^\d]/g, "");
								T({ prefix_min_count: t === "" ? 0 : Number(t) });
							}
						}), /* @__PURE__ */ (0, $.jsx)(ve, {
							"aria-label": X("cleanup:organize.collisionAria"),
							prefix: X("cleanup:organize.collisionPrefix"),
							className: "w-fit min-w-40",
							selectedKey: b.collision || "skip",
							onSelectionChange: (e) => {
								e !== null && T({ collision: String(e) });
							},
							children: Ae.map((e) => /* @__PURE__ */ (0, $.jsx)(ye, {
								id: e.id,
								textValue: vn(e.id, e.label),
								children: vn(e.id, e.label)
							}, e.id))
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: X("cleanup:organize.rulesHint")
					}),
					n?.presets?.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": X("cleanup:organize.applyPreset"),
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-caption-1-medium text-text-secondary",
							children: X("cleanup:organize.applyPreset")
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: n.presets.map((e) => {
								let t = Fe(e, "label");
								return /* @__PURE__ */ (0, $.jsx)(r, {
									variant: "secondary",
									size: "small",
									title: e.example || t,
									className: "max-w-full [&>span]:min-w-0 [&>span]:shrink",
									onClick: () => {
										H({
											file: e.file,
											dir: e.dir
										}), e.javorg_mode || e.output_root !== void 0 || e.collision ? ie(e) : (v({ ...fn }), S(null), C(null)), F.current = !1, I.reset();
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
						"aria-busy": N.isFetching,
						"data-organize-example": "",
						className: "text-caption-1-regular text-text-secondary",
						children: [
							X("cleanup:organize.examplePath"),
							/* @__PURE__ */ (0, $.jsx)("code", {
								className: "wrap-anywhere",
								children: N.data?.example || N.data?.error || (N.isError ? K(N.error) : X("cleanup:organize.previewLoading"))
							}),
							b.output_root ? X("cleanup:organize.exampleOutputRoot", { root: b.output_root }) : null
						]
					}),
					n?.placeholders?.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": X("cleanup:organize.insertParameter"),
						children: [/* @__PURE__ */ (0, $.jsxs)("p", {
							className: "text-caption-1-regular text-text-secondary",
							"aria-live": "polite",
							children: [/* @__PURE__ */ (0, $.jsx)("strong", {
								className: "text-caption-1-semibold text-text-primary",
								children: X("cleanup:organize.insertParameter")
							}), X("cleanup:organize.insertTarget", { target: X(P === "file" ? "cleanup:organize.fileTemplate" : "cleanup:organize.dirTemplate") })]
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: n.placeholders.map((e) => {
								let t = Mt(`labels.organizeTemplates.placeholder.${e.key}`, e.label);
								return /* @__PURE__ */ (0, $.jsx)(r, {
									variant: "ghost",
									size: "small",
									"aria-label": `${t} {${e.key}}`,
									onClick: () => Se(e.key),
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
						className: "text-caption-1-regular leading-4.5 text-text-secondary",
						children: se
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"aria-live": "polite",
				className: "mt-3 flex flex-col gap-2 empty:hidden",
				children: U
			})
		]
	});
}
// src/react/data-cleanup/orphan-records-card.tsx
var xn = Y("play"), Sn = Object.fromEntries([
	...pe,
	["rating", X("catalog:shared.rating")],
	["play_count", X("catalog:catalogList.plays")],
	["last_played", X("catalog:catalogList.lastWatched")],
	["o_count", X("catalog:catalogList.climaxCount")]
]), Cn = () => J.invalidateQueries({
	queryKey: le,
	exact: !0
});
function wn(e, t) {
	return Ie({
		title: X("cleanup:orphans.deleteRecord"),
		holdToConfirm: !0,
		body: Tt(e.records) ? X("cleanup:orphans.deleteBodyWithActivity", {
			name: e.name,
			records: Tt(e.records)
		}) : X("cleanup:orphans.deleteBody", { name: e.name }),
		confirmLabel: X("cleanup:orphans.deleteRecord"),
		danger: !0,
		onConfirm: t
	});
}
async function Tn(e, t) {
	t((await wt(e.id)).blocked.length ? X("cleanup:orphans.fileRestored", { name: e.name }) : X("cleanup:orphans.recordDeleted", { name: e.name })), Cn();
}
function En({ item: e, toast: t }) {
	let [n, i] = (0, Q.useState)(e.candidates[0]?.id ?? null), a = Wt({
		mutationFn: () => Ae(e.id, Number(n)),
		onSuccess: () => {
			let r = e.candidates.find((e) => e.id === n);
			t(X("cleanup:orphans.attached", {
				name: e.name,
				target: r?.name ?? X("cleanup:orphans.selectedFile")
			})), Cn();
		},
		onError: (e) => t(K(e))
	}), o = Wt({ mutationFn: () => Tn(e, t) }), s = () => {
		wn(e, () => o.mutateAsync());
	}, c = a.isPending || o.isPending;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				...G(c),
				onClick: s,
				children: X("cleanup:orphans.deleteRecord")
			}),
			e.candidates.length ? /* @__PURE__ */ (0, $.jsx)(ve, {
				"data-orphan-target": "",
				"aria-label": X("cleanup:orphans.targetLabel", { name: e.name }),
				prefix: X("cleanup:orphans.targetPrefix"),
				className: "w-52",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && i(Number(e));
				},
				children: e.candidates.map((e) => /* @__PURE__ */ (0, $.jsx)(ye, {
					id: e.id,
					textValue: Me(e),
					children: Me(e)
				}, e.id))
			}) : null,
			e.candidates.length ? /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "primary",
				size: "small",
				disabled: n === null,
				...G(c),
				onClick: () => a.mutate(),
				children: X("cleanup:orphans.moveActivity")
			}) : null
		]
	});
}
function Dn({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "relative inline-grid aspect-16/10 w-24 flex-none place-items-center max-cleanup-tight:hidden overflow-hidden rounded-lg border border-separator-border bg-media-placeholder text-text-tertiary",
			children: [/* @__PURE__ */ (0, $.jsx)(xn, {
				"aria-hidden": !0,
				className: "size-5"
			}), e.has_thumb ? /* @__PURE__ */ (0, $.jsx)(_, {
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
					e.location ? /* @__PURE__ */ (0, $.jsx)(be, {
						source: e.location,
						label: re[e.location] || e.location
					}) : null
				]
			})]
		})]
	});
}
function On({ toast: e }) {
	let [t, n] = (0, Q.useState)([]), r = Z({
		queryKey: le,
		queryFn: ({ signal: e }) => tt(e)
	}), i = r.data?.items ?? [], a = { receipt: e }, o = (t) => {
		let n = [{
			id: "delete",
			label: X("cleanup:orphans.deleteRecord"),
			icon: ie,
			danger: !0,
			run: () => {
				wn(t, () => Tn(t, e));
			}
		}];
		return t.candidates.length && n.unshift({
			id: "target",
			label: X("cleanup:orphans.targetLabel", { name: t.name }),
			icon: pt,
			run: (e) => {
				e.querySelector("[data-orphan-target] button")?.click();
			}
		}), n;
	}, s = (e) => {
		let t = null;
		return {
			key: "purge",
			label: X("cleanup:orphans.deleteSelectedCount", { count: e }),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: (e) => ({
				title: X("cleanup:orphans.deleteSelectedTitle"),
				danger: !0,
				body: X("cleanup:orphans.deleteSelectedBody", { count: e.length }),
				items: e.map((e) => e.name)
			}),
			run: async (e) => {
				t = await wt(e.map((e) => e.id));
			},
			receipt: () => t ? X("cleanup:orphans.purged", { count: t.purged }) + (t.blocked.length ? X("cleanup:orphans.purgedBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, c = [
		{
			id: "item",
			label: X("cleanup:shared.video"),
			width: 480,
			min: 320,
			value: (e) => e.name,
			render: (e) => /* @__PURE__ */ (0, $.jsx)(Dn, { item: e })
		},
		{
			id: "records",
			label: X("cleanup:orphans.columnActivity"),
			width: 176,
			min: 144,
			value: (e) => Tt(e.records),
			filter: {
				values: (e) => Object.keys(e.records).filter((t) => e.records[t]),
				option: (e) => ({ label: Sn[e] || e })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				className: "block min-w-0 whitespace-normal wrap-anywhere",
				children: Tt(e.records) || X("cleanup:shared.none")
			})
		},
		{
			id: "target",
			label: X("cleanup:shared.actions"),
			width: i.some((e) => e.candidates.length) ? 360 : 128,
			min: 128,
			value: (e) => e.candidates.length,
			render: (t) => /* @__PURE__ */ (0, $.jsx)(En, {
				item: t,
				toast: e
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsx)("section", {
		id: "orphan-records",
		"aria-labelledby": "orphan-records-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: r.isError ? /* @__PURE__ */ (0, $.jsxs)(m, {
			layout: "stack",
			labelledBy: "orphan-records-title",
			children: [/* @__PURE__ */ (0, $.jsx)(ee, {
				id: "orphan-records-title",
				children: X("cleanup:tools.orphanRecords")
			}), /* @__PURE__ */ (0, $.jsx)(P, {
				titleKey: "cleanup:orphans.loadFailed",
				query: r
			})]
		}) : /* @__PURE__ */ (0, $.jsx)(p, {
			preferenceId: "orphan-records",
			label: X("cleanup:orphans.tableLabel"),
			items: i,
			columns: c,
			contextOperations: o,
			title: X("cleanup:tools.orphanRecords"),
			titleId: "orphan-records-title",
			unit: X("cleanup:orphans.unit"),
			description: ue,
			rowId: (e) => String(e.id),
			rowLabel: (e) => e.name,
			selected: t,
			onSelected: n,
			actions: (e) => [{
				items: e,
				host: a,
				action: s(e.length),
				done: () => {
					n([]), Cn();
				}
			}]
		})
	});
}
// src/react/data-cleanup/performer-delete-card.tsx
function kn({ person: e }) {
	let t = Be("performer", e.k, e.entity_id);
	return /* @__PURE__ */ (0, $.jsxs)("a", {
		href: He("performer", e.k, e.entity_id),
		title: t,
		className: "flex min-w-0 items-center gap-3 text-text-primary",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			"aria-hidden": !0,
			className: Le("relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium", x),
			dangerouslySetInnerHTML: { __html: `<span>${Ue(ct(t))}</span>` + Ve({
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
function An(e, t, n) {
	let r = (e) => e.slice(0, 5).join(X("cleanup:shared.listSeparator")), i = e.length > 5 ? X("cleanup:performerDelete.moreNames", {
		names: r(e),
		total: e.length
	}) : r(e), a = t.length > 5 ? X("cleanup:performerDelete.moreExamples", {
		examples: r(t),
		total: t.length
	}) : r(t);
	return [
		X("cleanup:performerDelete.bodyScope", {
			names: i,
			count: n.total,
			size: lt(n.bytes)
		}),
		X("cleanup:performerDelete.bodyWarning"),
		...n.shared ? [X("cleanup:performerDelete.sharedFiles", { count: n.shared })] : [],
		X("cleanup:performerDelete.bodyExamples", { examples: a })
	].join(X("cleanup:shared.sentenceGap"));
}
function jn({ toast: e }) {
	Ut();
	let n = Z({
		queryKey: j,
		queryFn: ({ signal: e }) => We(e)
	}), [i, a] = (0, Q.useState)([]), [o, s] = (0, Q.useState)(""), [c, l] = (0, Q.useState)(null), [d, f] = (0, Q.useState)(""), h = {
		receipt: e,
		failure: (e) => f(K(e))
	}, g = (0, Q.useMemo)(() => [
		{
			id: "name",
			label: X("cleanup:shared.actress"),
			width: 280,
			min: 160,
			value: (e) => e.k,
			filter: {
				values: (e) => e.k,
				option: (e, t) => ({
					label: Be("performer", e, t?.entity_id),
					searchTerms: t?.aliases,
					leading: t && /* @__PURE__ */ (0, $.jsx)(u, { person: {
						...t,
						id: t.entity_id,
						name: e
					} })
				})
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)(kn, { person: e })
		},
		{
			id: "works",
			label: X("cleanup:shared.videos"),
			width: 104,
			min: 80,
			value: (e) => e.n,
			filter: {
				range: "count",
				value: (e) => e.n
			},
			render: (e) => X("cleanup:performerDelete.videoCount", { count: e.n })
		},
		{
			id: "files",
			label: X("cleanup:shared.files"),
			width: 104,
			min: 80,
			value: (e) => e.file_count,
			filter: {
				range: "count",
				value: (e) => e.file_count
			},
			render: (e) => X("cleanup:performerDelete.fileCount", { count: e.file_count })
		},
		{
			id: "bytes",
			label: X("cleanup:performerDelete.columnSize"),
			width: 136,
			min: 104,
			value: (e) => e.bytes,
			filter: {
				range: "size",
				value: (e) => e.bytes
			},
			render: (e) => lt(e.bytes)
		}
	], []), _ = o.toLocaleLowerCase(), y = (n.data?.items || []).filter((e) => !_ || [
		e.k,
		Be("performer", e.k, e.entity_id),
		...e.aliases
	].some((e) => e.toLocaleLowerCase().includes(_))), b = () => {
		let e = null, t = null;
		return {
			key: "performer-delete",
			label: X("cleanup:performerDelete.deleteSelected"),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: async (t) => {
				f("");
				let n = await Ge(t.map((e) => e.entity_id));
				if (!n.total) throw Error(X("cleanup:performerDelete.nothingToDelete"));
				e = n;
				let r = n.performers.map((e) => Be("performer", e.name, e.id)), i = [...new Set(n.items.map((e) => e.code || e.name || `#${e.id}`))];
				return {
					title: X("cleanup:performerDelete.confirmTitle"),
					confirmLabel: X("cleanup:performerDelete.confirm"),
					danger: !0,
					body: An(r, i, n)
				};
			},
			run: async () => {
				t = await ze(e), l(t), await Promise.all([J.invalidateQueries({
					queryKey: j,
					exact: !0
				}), J.invalidateQueries({
					queryKey: Se,
					exact: !0
				})]);
			},
			receipt: () => t ? X("cleanup:performerDelete.purged", { count: t.purged }) + (t.blocked.length ? X("cleanup:performerDelete.doneBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, x = c ? [
		...c.blocked.map((e) => ({
			path: e.path,
			reason: Mt(e.reason_code ?? "", e.reason, e.reason_params)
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
		"aria-label": X("cleanup:tools.bulkDelete"),
		children: [
			n.isPending ? /* @__PURE__ */ (0, $.jsx)("div", { dangerouslySetInnerHTML: { __html: Pe("batch-delete") } }) : n.isError ? /* @__PURE__ */ (0, $.jsxs)(m, {
				layout: "stack",
				labelledBy: "batch-delete-title",
				children: [/* @__PURE__ */ (0, $.jsx)(ee, {
					id: "batch-delete-title",
					children: X("cleanup:tools.bulkDelete")
				}), /* @__PURE__ */ (0, $.jsx)(O, {
					tone: "error",
					title: X("cleanup:performerDelete.loadFailed"),
					action: /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						size: "small",
						onClick: () => void n.refetch(),
						children: X("cleanup:shared.retry")
					}),
					children: K(n.error)
				})]
			}) : /* @__PURE__ */ (0, $.jsx)(p, {
				preferenceId: "performer-delete",
				label: X("cleanup:performerDelete.tableLabel"),
				title: X("cleanup:tools.bulkDelete"),
				titleId: "batch-delete-title",
				unit: X("cleanup:performerDelete.unit"),
				description: t,
				items: y,
				columns: g,
				rowId: (e) => String(e.entity_id),
				rowLabel: (e) => Be("performer", e.k, e.entity_id),
				selected: i,
				onSelected: a,
				toolbarActions: /* @__PURE__ */ (0, $.jsx)(v, {
					label: X("cleanup:performerDelete.search"),
					value: o,
					onQuery: (e) => {
						s(e), a([]);
					}
				}),
				actions: (e, t) => [{
					action: b(),
					items: e,
					host: h,
					done: t,
					rowAction: {
						label: X("cleanup:performerDelete.deleteVideosForRow"),
						icon: ie
					}
				}]
			}),
			d ? /* @__PURE__ */ (0, $.jsx)(O, {
				tone: "error",
				title: X("cleanup:performerDelete.planFailed"),
				children: d
			}) : null,
			c ? /* @__PURE__ */ (0, $.jsx)(O, {
				tone: x.length ? "warning" : "info",
				title: X("cleanup:performerDelete.purged", { count: c.purged }),
				extra: x.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					className: "flex flex-col gap-2 text-body-2-regular wrap-anywhere",
					children: x.slice(0, 5).map((e, t) => /* @__PURE__ */ (0, $.jsx)("p", { children: X("shell:format.withNote", {
						text: e.path,
						note: e.reason
					}) }, t))
				}) : null,
				children: x.length ? X("cleanup:performerDelete.partialFailure", {
					count: c.blocked.length,
					quarantined: c.cleanup_pending.length,
					cacheFiles: c.cache_blocked.length
				}) : X("cleanup:performerDelete.done")
			}) : null
		]
	});
}
// src/react/data-cleanup/resource-sync-card.tsx
var Mn = Y("git-compare"), Nn = Y("rotate-cw"), Pn = X("cleanup:resourceSync.cleanUpDead"), Fn = "px-6 py-3", In = "inline-grid w-full grid-flow-col auto-cols-fr gap-4 max-plain-stat-pair:grid-flow-row max-plain-stat-pair:grid-cols-2 max-plain-stat-single:grid-cols-1", Ln = (e) => Number(e || 0).toLocaleString();
function Rn({ scan: e, partial: t = !1 }) {
	let n = e.cache ?? {
		files: 0,
		bytes: 0
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("div", {
		className: In,
		children: (e.sources ?? []).map((e) => /* @__PURE__ */ (0, $.jsxs)("article", {
			className: yt(),
			children: [/* @__PURE__ */ (0, $.jsx)(M, {
				label: _e[e.location] || X("cleanup:resourceSync.storageFallback"),
				mark: /* @__PURE__ */ (0, $.jsx)(xe, { mark: oe[e.location] ?? "database" }),
				aside: /* @__PURE__ */ (0, $.jsx)(Xt, {
					online: e.online,
					children: e.online ? X("cleanup:resourceSync.online") : X("cleanup:resourceSync.offline")
				}),
				figure: e.online ? X("cleanup:resourceSync.missingCount", { count: Number(e.missing || 0) }) : "—",
				meta: e.online ? Nt(e) : X("cleanup:resourceSync.skipped", { summary: Nt(e) }),
				wrapMeta: !0
			}), e.online && e.unreadable > 0 ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsxs)(H, {
					tone: "warning",
					children: [
						Ln(e.unreadable),
						" ",
						X("cleanup:resourceSync.unreadableDirs")
					]
				})
			}) : null]
		}, e.location))
	}), !t && /* @__PURE__ */ (0, $.jsxs)("div", {
		className: In,
		children: [
			/* @__PURE__ */ (0, $.jsx)("article", {
				className: yt(),
				children: /* @__PURE__ */ (0, $.jsx)(M, {
					label: X("cleanup:resourceSync.toPurge"),
					figure: X("cleanup:resourceSync.purgeCount", { count: Number(Ct(e) || 0) }),
					meta: X("cleanup:resourceSync.purgeHint")
				})
			}),
			/* @__PURE__ */ (0, $.jsx)("article", {
				className: yt(),
				children: /* @__PURE__ */ (0, $.jsx)(M, {
					label: X("cleanup:resourceSync.toVanish"),
					figure: X("cleanup:resourceSync.vanishCount", { count: Number(e.vanish || 0) }),
					meta: X("cleanup:resourceSync.vanishHint")
				})
			}),
			/* @__PURE__ */ (0, $.jsx)("article", {
				className: yt(),
				children: /* @__PURE__ */ (0, $.jsx)(M, {
					label: X("cleanup:resourceSync.emptyDirs"),
					figure: X("cleanup:resourceSync.emptyDirCount", { count: Number(e.empty || 0) }),
					meta: X("cleanup:resourceSync.emptyDirsHint")
				})
			}),
			/* @__PURE__ */ (0, $.jsx)("article", {
				className: yt(),
				children: /* @__PURE__ */ (0, $.jsx)(M, {
					label: X("cleanup:resourceSync.cache"),
					figure: X("cleanup:resourceSync.cacheCount", { count: Number(n.files || 0) }),
					meta: n.files ? lt(n.bytes) : ""
				})
			})
		]
	})] });
}
function zn({ toast: t, writeAccess: n }) {
	let a = Ht({
		queryKey: he,
		queryFn: ({ signal: e }) => it(e),
		start: Rt,
		onFinish: (e) => {
			if (J.invalidateQueries({
				queryKey: Se,
				exact: !0
			}), J.invalidateQueries({
				queryKey: I,
				exact: !0
			}), e.status !== "complete") return;
			let { done: n, left: r } = Oe(e);
			r ? t(X("cleanup:resourceSync.applyLeftovers", {
				done: Ln(n),
				count: Number(r || 0)
			}), { warning: !0 }) : t(X("cleanup:resourceSync.cleaned"));
		}
	}), o = Ht({
		queryKey: I,
		queryFn: ({ signal: e }) => at(e),
		start: zt,
		onStarted: () => a.dismiss()
	}), s = o.start.isPending ? void 0 : o.job, c = o.running || o.start.isPending, l = a.running || a.start.isPending, u = !!o.job && !!a.job, d = u && n?.readOnly === !1, f = s?.status === "complete" || s?.status === "failed", p = X(c ? "cleanup:resourceSync.scanning" : f ? "cleanup:resourceSync.scanAgain" : "cleanup:resourceSync.checkFiles"), h = (e) => void Ie({
		holdToConfirm: !0,
		title: Pn,
		body: U(e),
		confirmLabel: Pn,
		danger: !0,
		onConfirm: () => a.start.mutateAsync(e.scan_id || "")
	}), g = o.start.isPending || o.start.isError ? null : a.outcome, _ = (e) => {
		let t = Oe(e).left > 0;
		return /* @__PURE__ */ (0, $.jsx)(O, {
			tone: t ? "warning" : "success",
			title: X(t ? "cleanup:shared.partiallyCompleted" : "cleanup:resourceSync.cleanupResult"),
			children: ke(e, lt)
		});
	}, v = null, y = null;
	if (g?.status === "failed") y = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:resourceSync.cleanupIncomplete"),
		action: /* @__PURE__ */ (0, $.jsx)(i, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: X("shell:routeTitle.tasks")
			})
		}),
		children: q(g, "error") || X("cleanup:shared.checkTaskLogFiles")
	});
	else if (g) y = _(g);
	else if (a.running) v = /* @__PURE__ */ (0, $.jsx)(Ce, {
		embedded: !0,
		kind: Ee("resource-apply"),
		label: q(a.job) || X("cleanup:resourceSync.applying")
	});
	else if (o.start.isError) y = /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:resourceSync.scanFailed"),
		children: K(o.start.error)
	});
	else if (o.query.isError && s) y = /* @__PURE__ */ (0, $.jsx)(P, {
		titleKey: "cleanup:resourceSync.scanStatusUnavailable",
		query: o.query,
		className: Fn
	});
	else if (s?.status === "running") {
		let t = jt(s);
		v = /* @__PURE__ */ (0, $.jsx)(Ce, {
			embedded: !0,
			kind: Ee("resource-scan"),
			label: t,
			labelContent: s.total_sources ? /* @__PURE__ */ (0, $.jsx)(e, { value: t }) : t,
			value: s.completed_sources,
			total: s.total_sources
		}), s.sources?.length && (y = /* @__PURE__ */ (0, $.jsx)(Rn, {
			scan: s,
			partial: !0
		}));
	} else if (s?.status === "failed") y = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [s.sources?.length ? /* @__PURE__ */ (0, $.jsx)(Rn, {
		scan: s,
		partial: !0
	}) : null, /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:resourceSync.scanFailed"),
		children: q(s, "error") || X("cleanup:resourceSync.backgroundScanFailed")
	})] });
	else if (s?.status === "complete" && s.applied) y = a.job?.status === "complete" ? _(a.job) : /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "neutral",
		title: X("cleanup:resourceSync.cleanupResult"),
		children: X("cleanup:resourceSync.alreadyCleaned")
	});
	else if (s?.status === "complete") {
		let e = ut(s);
		y = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Rn, { scan: s }), e ? /* @__PURE__ */ (0, $.jsx)(O, {
			tone: "neutral",
			title: X("cleanup:resourceSync.toClean"),
			action: /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				disabled: !d,
				...G(l),
				onClick: () => {
					d && h(s);
				},
				children: l ? X("cleanup:resourceSync.applyingButton") : Pn
			}),
			children: W(s)
		}) : /* @__PURE__ */ (0, $.jsx)("p", {
			className: "mr-auto text-body-regular text-notification-success-foreground",
			children: X("cleanup:resourceSync.nothingToClean")
		})] });
	}
	return a.start.isError && !g && (y = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [y, /* @__PURE__ */ (0, $.jsx)(O, {
		tone: "error",
		title: X("cleanup:resourceSync.cleanupFailed"),
		children: K(a.start.error)
	})] })), /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "resource-sync",
		"aria-labelledby": "resource-sync-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: [
			n?.readOnly ? /* @__PURE__ */ (0, $.jsx)(O, {
				tone: "warning",
				action: n.writerUrl ? /* @__PURE__ */ (0, $.jsx)(i, {
					variant: "secondary",
					size: "small",
					href: n.writerUrl,
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": "cleanup.resourceSync.goToPrimary",
						children: X("cleanup:resourceSync.goToPrimary")
					})
				}) : void 0,
				children: n.readOnlyMessage
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(m, {
				layout: "split",
				labelledBy: "resource-sync-title",
				footer: /* @__PURE__ */ (0, $.jsx)(r, {
					"data-resource-scan": !0,
					leadingIcon: f && !c ? Nn : Mn,
					disabled: !u,
					...G(c),
					onClick: () => {
						u && !c && o.start.mutate();
					},
					children: p
				}),
				children: [
					/* @__PURE__ */ (0, $.jsx)(ee, {
						id: "resource-sync-title",
						gap: "small",
						children: X("cleanup:tools.resourceSync")
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "max-w-190 text-body-2-regular leading-5 text-text-secondary",
						children: L
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"aria-live": "polite",
						className: "mt-4 flex flex-col gap-2 empty:hidden",
						children: [o.query.isPending || a.query.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
							role: "status",
							"aria-label": X("cleanup:resourceSync.statusLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-6 rounded-md"
						}) : null, v]
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-4 empty:hidden",
				children: [
					!o.job && o.query.isError ? /* @__PURE__ */ (0, $.jsx)(P, {
						titleKey: "cleanup:resourceSync.scanStatusUnavailable",
						query: o.query,
						className: Fn
					}) : null,
					a.query.isError ? /* @__PURE__ */ (0, $.jsx)(P, {
						titleKey: "cleanup:resourceSync.applyStatusUnavailable",
						query: a.query,
						className: Fn
					}) : null,
					y
				]
			})
		]
	});
}
// src/react/data-cleanup/data-cleanup-tool-page.tsx
function Bn({ toast: e, writeAccess: t }) {
	let n = Z({
		queryKey: D,
		queryFn: ({ signal: e }) => Qe(e)
	});
	return n.isError ? /* @__PURE__ */ (0, $.jsx)(P, {
		titleKey: "cleanup:resourceSync.storageLoadFailed",
		query: n
	}) : n.isPending ? /* @__PURE__ */ (0, $.jsx)("p", {
		role: "status",
		children: X("cleanup:resourceSync.storageLoading")
	}) : dt(n.data) ? /* @__PURE__ */ (0, $.jsx)(zn, {
		toast: e,
		writeAccess: t
	}) : /* @__PURE__ */ (0, $.jsxs)(m, {
		layout: "stack",
		label: X("cleanup:tools.resourceSync"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(ee, { children: X("cleanup:tools.resourceSync") }),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: X("cleanup:resourceSync.noDirectories")
			}),
			/* @__PURE__ */ (0, $.jsx)("a", {
				href: "/settings/library",
				className: "text-body-medium text-accent-600 underline",
				children: X("cleanup:resourceSync.setUpLibrary")
			})
		]
	});
}
function Vn({ tool: e, toast: t, failure: n, writeAccess: r }) {
	let i = (e) => t(e), a;
	switch (e) {
		case "organize":
			a = /* @__PURE__ */ (0, $.jsx)(bn, {
				toast: i,
				failure: n
			});
			break;
		case "resource-sync":
			a = /* @__PURE__ */ (0, $.jsx)(Bn, {
				toast: t,
				writeAccess: r
			});
			break;
		case "orphan-records":
			a = /* @__PURE__ */ (0, $.jsx)(On, { toast: i });
			break;
		case "media-repair":
			a = /* @__PURE__ */ (0, $.jsx)(tn, { toast: i });
			break;
		case "links":
			a = /* @__PURE__ */ (0, $.jsx)(dn, {});
			break;
		case "batch-delete": a = /* @__PURE__ */ (0, $.jsx)(jn, { toast: i });
	}
	return /* @__PURE__ */ (0, $.jsx)(qt, { children: a });
}
// src/react/data-cleanup/data-cleanup-page.tsx
function Hn(e, t) {
	return e.data === void 0 ? e.isError ? {
		figure: X("cleanup:overview.loadFailed"),
		state: "error"
	} : {
		figure: X("cleanup:overview.loading"),
		state: "loading"
	} : t(e.data);
}
function Un({ section: e, label: t, icon: n, value: r, open: i }) {
	return /* @__PURE__ */ (0, $.jsx)("button", {
		type: "button",
		className: yt({ interactive: !0 }),
		"data-cleanup-go": e,
		"data-entry-state": r.state,
		"aria-busy": r.state === "loading" || void 0,
		onClick: () => i(e),
		children: /* @__PURE__ */ (0, $.jsx)(M, {
			label: t,
			icon: n,
			figure: r.figure,
			meta: r.meta
		})
	});
}
function Wn({ tool: e, navigate: t }) {
	let n = Y(e.icon);
	return /* @__PURE__ */ (0, $.jsx)(Qt, {
		label: e.title,
		icon: n,
		summary: e.description,
		attributes: { "data-cleanup-tool": e.key },
		onOpen: () => t(e.path + location.search)
	});
}
var Gn = Y("square-check-big"), Kn = Y("sparkles"), qn = Y("file-stack"), Jn = Y("file-archive"), Yn = Y("trash"), Xn = () => {
	for (let e of [
		z,
		N,
		f,
		b
	]) J.invalidateQueries({
		queryKey: e,
		exact: !0
	});
};
function Zn({ toast: e, open: t, navigate: n }) {
	let r = Z({
		queryKey: z,
		queryFn: ({ signal: e }) => ot(e)
	}), i = Z({
		queryKey: N,
		queryFn: ({ signal: e }) => nt(e)
	}), a = Z({
		queryKey: f,
		queryFn: ({ signal: e }) => Ke(e)
	}), l = Z({
		queryKey: b,
		queryFn: ({ signal: e }) => qe(e)
	}), u = Z({
		queryKey: Se,
		queryFn: ({ signal: e }) => st(e)
	});
	return (0, Q.useEffect)(() => {
		let e = s[location.hash];
		e && _t.replace(e + location.search);
	}, []), /* @__PURE__ */ (0, $.jsxs)(qt, { children: [
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-pending",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(B, {
				id: "cleanup-pending",
				children: X("cleanup:overview.needsAttention")
			}), /* @__PURE__ */ (0, $.jsxs)("div", {
				className: de,
				children: [
					/* @__PURE__ */ (0, $.jsx)(Un, {
						section: "review",
						label: X("cleanup:overview.review"),
						icon: Gn,
						open: t,
						value: Hn(r, kt)
					}),
					/* @__PURE__ */ (0, $.jsx)(Un, {
						section: "duplicates",
						label: X("cleanup:overview.duplicates"),
						icon: qn,
						open: t,
						value: Hn(a, (e) => Number(e.total || 0) ? {
							figure: X("cleanup:overview.duplicateGroups", {
								count: Number(e.total),
								files: Number(e.files || 0).toLocaleString()
							}),
							meta: X("cleanup:overview.reclaimable", { size: lt(e.reclaimable || 0) })
						} : { figure: X("cleanup:overview.noDuplicates") })
					}),
					/* @__PURE__ */ (0, $.jsx)(Un, {
						section: "ads",
						label: X("cleanup:overview.junkFiles"),
						icon: Jn,
						open: t,
						value: Hn(l, (e) => ({
							figure: X("cleanup:overview.junkUndecided", { count: Number(e.pending_total || 0) }),
							meta: ft(e)
						}))
					}),
					/* @__PURE__ */ (0, $.jsx)(Un, {
						section: "quality",
						label: X("cleanup:overview.hdUpgrades"),
						icon: Kn,
						open: t,
						value: Hn(i, (e) => ({ figure: X("cleanup:overview.upgradesPending", { count: Number(e.total || 0) }) }))
					}),
					/* @__PURE__ */ (0, $.jsx)(Un, {
						section: "trash",
						label: X("cleanup:overview.trash"),
						icon: Yn,
						open: t,
						value: Hn(u, (e) => ({
							figure: X("cleanup:overview.trashCount", { count: Number(e.total || 0) }),
							meta: e.total ? X("cleanup:overview.trashSize", { size: lt(e.bytes || 0) }) : X("cleanup:overview.trashEmptyHint")
						}))
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, $.jsx)("div", {
			id: "libraryProcessing",
			className: "scroll-mt-20",
			children: /* @__PURE__ */ (0, $.jsx)(T, {
				toast: (t) => e(t),
				onComplete: Xn
			})
		}),
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-maintenance",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(B, {
				id: "cleanup-maintenance",
				children: X("cleanup:overview.maintenanceSection")
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: o,
				children: c.filter((e) => e.key !== "batch-delete").map((e) => /* @__PURE__ */ (0, $.jsx)(Wn, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		}),
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-deletion",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(B, {
				id: "cleanup-deletion",
				children: X("cleanup:overview.deletionSection")
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: o,
				children: c.filter((e) => e.key === "batch-delete").map((e) => /* @__PURE__ */ (0, $.jsx)(Wn, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		})
	] });
}
export { Zn as DataCleanupPage, Vn as DataCleanupToolPage };

//# debugId=adf004aa-72af-4469-9813-a11e35dc8e8e