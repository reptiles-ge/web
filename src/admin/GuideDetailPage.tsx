import {
  Alert,
  Button,
  Card,
  Checkbox,
  Form,
  Input,
  InputNumber,
  Result,
  Select,
  Space,
  Spin,
  Tabs,
  Typography,
} from "antd";
import { useRef, useState, useTransition } from "react";

import { locales } from "@/i18n/locales";
import { GROUP_HUBS } from "@/lib/groupHubs";
import {
  GUIDE_AUDIENCE_IDS,
  type GuideAudienceId,
  guideAudiences,
} from "@/lib/guideAudiences";

import { AdminLink } from "./AdminLink";
import { AdminSaveError, SessionExpiredError } from "./adminResponse";
import {
  audienceLabels,
  fetchAdminGuide,
  type GuideDocument,
  saveAdminGuide,
} from "./guides";
import { navigate } from "./router";
import { useAdminData } from "./useAdminList";

type GuideCopy = GuideDocument["copy"]["ka"];
type Locale = keyof GuideDocument["copy"];
type Props = { id: string; onSessionExpired: () => void };

const optionalFields = ["intro", "notice"] as const;
const textFields = ["title", "metaTitle", "description", "summary"] as const;
const localeLabels: Record<Locale, string> = {
  en: "English",
  ka: "Georgian",
  ru: "Russian",
  tr: "Turkish",
};

export function GuideDetailPage({ id, onSessionExpired }: Props) {
  if (id === "new") {
    return (
      <GuideEditor
        article={blankArticle()}
        onSessionExpired={onSessionExpired}
        status="draft"
        version={0}
      />
    );
  }
  return <ExistingGuide id={id} onSessionExpired={onSessionExpired} />;
}

function blankArticle(): GuideDocument {
  return {
    copy: { en: makeCopy(), ka: makeCopy(), ru: makeCopy(), tr: makeCopy() },
    hero: {
      alt: { en: "", ka: "", ru: "", tr: "" },
      height: 0,
      src: "",
      width: 0,
    },
    id: "",
    ogImage: "",
    parentHub: "fish",
    pathname: "",
    search: {
      icon: "guide",
      keywords: [],
      subtitle: { en: "", ka: "", ru: "", tr: "" },
      title: { en: "", ka: "", ru: "", tr: "" },
    },
    sources: [],
  };
}

function ExistingGuide({ id, onSessionExpired }: Props) {
  const result = useAdminData(() => fetchAdminGuide(id), onSessionExpired);
  if (result.status === "loading") return <Spin aria-label="Loading guide" />;
  if (!result.data)
    return (
      <Result
        extra={<Button onClick={result.reload}>Retry</Button>}
        status="error"
        title="Cannot load the guide"
      />
    );
  return <GuideEditor {...result.data} onSessionExpired={onSessionExpired} />;
}

function GuideCopyFields({
  alt,
  copy,
  onAlt,
  onCopy,
  onSearch,
  search,
}: {
  alt: string;
  copy: GuideCopy;
  onAlt: (value: string) => void;
  onCopy: (copy: GuideCopy) => void;
  onSearch: (field: "subtitle" | "title", value: string) => void;
  search: { subtitle: string; title: string };
}) {
  const [sectionKeys, setSectionKeys] = useState(() =>
    copy.sections.map(() => crypto.randomUUID()),
  );

  function removeSection(index: number) {
    setSectionKeys((keys) => keys.filter((_, i) => i !== index));
    onCopy({ ...copy, sections: copy.sections.filter((_, i) => i !== index) });
  }

  function addSection() {
    const key = crypto.randomUUID();
    setSectionKeys((keys) => [...keys, key]);
    onCopy({
      ...copy,
      sections: [...copy.sections, { heading: "", paragraphs: [""] }],
    });
  }

  return (
    <>
      {textFields.map((key) => (
        <Form.Item
          key={key}
          label={
            key === "metaTitle"
              ? "SEO title"
              : key[0]?.toUpperCase() + key.slice(1)
          }
        >
          <Input.TextArea
            autoSize
            onChange={(event) => onCopy({ ...copy, [key]: event.target.value })}
            value={copy[key]}
          />
        </Form.Item>
      ))}
      {optionalFields.map((key) => (
        <Form.Item
          key={key}
          label={key === "intro" ? "Introduction" : "Notice"}
        >
          <Input.TextArea
            autoSize
            onChange={(event) =>
              onCopy({ ...copy, [key]: event.target.value || undefined })
            }
            value={copy[key] ?? ""}
          />
        </Form.Item>
      ))}
      <Form.Item label="Cover alt text">
        <Input onChange={(event) => onAlt(event.target.value)} value={alt} />
      </Form.Item>
      <Form.Item label="Search title">
        <Input
          onChange={(event) => onSearch("title", event.target.value)}
          value={search.title}
        />
      </Form.Item>
      <Form.Item label="Search subtitle">
        <Input
          onChange={(event) => onSearch("subtitle", event.target.value)}
          value={search.subtitle}
        />
      </Form.Item>
      {copy.sections.map((section, index) => (
        <Card
          key={sectionKeys[index]}
          size="small"
          style={{ marginBlockEnd: 12 }}
          title={`Section ${index + 1}`}
        >
          <Form.Item label="Heading">
            <Input
              onChange={(event) =>
                onCopy({
                  ...copy,
                  sections: copy.sections.map((item, i) =>
                    i === index
                      ? { ...item, heading: event.target.value }
                      : item,
                  ),
                })
              }
              value={section.heading}
            />
          </Form.Item>
          <Form.Item
            help="Separate paragraphs with a blank line."
            label="Paragraphs"
          >
            <Input.TextArea
              autoSize
              onChange={(event) =>
                onCopy({
                  ...copy,
                  sections: copy.sections.map((item, i) =>
                    i === index
                      ? {
                          ...item,
                          paragraphs: event.target.value.split("\n\n"),
                        }
                      : item,
                  ),
                })
              }
              value={section.paragraphs.join("\n\n")}
            />
          </Form.Item>
          <Button
            danger
            disabled={copy.sections.length === 1}
            onClick={() => removeSection(index)}
          >
            Remove section
          </Button>
        </Card>
      ))}
      <Button onClick={addSection}>Add section</Button>
    </>
  );
}

function GuideEditor({
  article,
  onSessionExpired,
  status: initialStatus,
  version: initialVersion,
}: {
  article: GuideDocument;
  onSessionExpired: () => void;
  status: "draft" | "published";
  version: number;
}) {
  const [draft, setDraft] = useState(article);
  const [status, setStatus] = useState(initialStatus);
  const [version, setVersion] = useState(initialVersion);
  const [pending, startSave] = useTransition();
  const saveRequest = useRef(false);
  const [notice, setNotice] = useState<null | {
    text: string;
    type: "error" | "success" | "warning";
  }>(null);
  const [advanced, setAdvanced] = useState<null | string>(null);

  function updateCopy(locale: Locale, next: GuideCopy) {
    setDraft({ ...draft, copy: { ...draft.copy, [locale]: next } });
  }

  const needsReview =
    version > 0 && (initialStatus === "published" || status === "published");

  function submit() {
    if (saveRequest.current) return;
    saveRequest.current = true;
    setNotice(null);
    startSave(async () => {
      try {
        const input =
          advanced === null ? draft : (JSON.parse(advanced) as GuideDocument);
        const saved = await saveAdminGuide(input, version, status);
        setDraft(input);
        if (saved.draftId) {
          navigate(`/drafts/guide-${saved.draftId}`);
          return;
        }
        setVersion(saved.version);
        setAdvanced(null);
        if (initialVersion === 0)
          navigate(`/guides/${saved.id}`, { replace: true });
        setNotice({ text: "Guide saved.", type: "success" });
      } catch (error) {
        if (error instanceof SessionExpiredError) onSessionExpired();
        else {
          const details =
            error instanceof AdminSaveError ? error.details.join("\n") : "";
          setNotice({
            text: [
              error instanceof Error ? error.message : "Cannot save the guide",
              details,
            ]
              .filter(Boolean)
              .join("\n"),
            type: "error",
          });
        }
      } finally {
        saveRequest.current = false;
      }
    });
  }

  return (
    <Space orientation="vertical" size="large" style={{ width: "100%" }}>
      <AdminLink path="/guides">All guides</AdminLink>
      <Typography.Title level={2}>
        {draft.copy.ka.title || "New guide"}
      </Typography.Title>
      {notice ? (
        <Alert
          description={
            <span style={{ whiteSpace: "pre-wrap" }}>{notice.text}</span>
          }
          showIcon
          type={notice.type}
        />
      ) : null}
      {needsReview ? (
        <Alert
          title="Changes stay in Drafts until approved. The public guide remains unchanged."
          type="info"
        />
      ) : null}
      <Form disabled={pending} layout="vertical" onFinish={submit}>
        <Card>
          <Form.Item label="Status">
            <Select
              disabled={version === 0}
              onChange={setStatus}
              options={[
                { label: "Draft", value: "draft" },
                { label: "Published", value: "published" },
              ]}
              value={status}
            />
          </Form.Item>
          {advanced !== null ? (
            <Form.Item label="Guide document (JSON)">
              <Input.TextArea
                autoSize={{ maxRows: 35, minRows: 12 }}
                onChange={(event) => setAdvanced(event.target.value)}
                value={advanced}
              />
            </Form.Item>
          ) : (
            <Tabs
              items={[
                {
                  children: (
                    <>
                      <Form.Item
                        help="Lowercase letters, numbers and hyphens. This becomes the URL."
                        label="Guide ID"
                      >
                        <Input
                          disabled={version > 0}
                          onChange={(event) =>
                            setDraft({
                              ...draft,
                              id: event.target.value,
                              pathname: `/guides/${event.target.value}`,
                            })
                          }
                          value={draft.id}
                        />
                      </Form.Item>
                      <Form.Item label="Group">
                        <Select
                          onChange={(parentHub) =>
                            setDraft({ ...draft, parentHub })
                          }
                          options={Object.keys(GROUP_HUBS).map((value) => ({
                            label: value,
                            value,
                          }))}
                          value={draft.parentHub}
                        />
                      </Form.Item>
                      <Form.Item
                        extra="Applies to all languages. Clear all to keep this guide off audience pages. It will still appear in All guides and its group."
                        label="Audiences"
                      >
                        <Space wrap>
                          <Checkbox.Group<GuideAudienceId>
                            aria-label="Audiences"
                            onChange={(audiences) =>
                              setDraft({ ...draft, audiences })
                            }
                            options={GUIDE_AUDIENCE_IDS.map((value) => ({
                              label: audienceLabels[value],
                              value,
                            }))}
                            value={[...guideAudiences(draft)]}
                          />
                          {draft.audiences === undefined ? (
                            <Typography.Text type="secondary">
                              Automatic
                            </Typography.Text>
                          ) : (
                            <Button
                              onClick={() => {
                                const { audiences: _audiences, ...rest } =
                                  draft;
                                setDraft(rest);
                              }}
                              size="small"
                            >
                              Restore defaults
                            </Button>
                          )}
                        </Space>
                      </Form.Item>
                      <Form.Item label="Cover image URL">
                        <Input
                          onChange={(event) =>
                            setDraft({
                              ...draft,
                              hero: { ...draft.hero, src: event.target.value },
                            })
                          }
                          value={draft.hero.src}
                        />
                      </Form.Item>
                      <Space wrap>
                        <Form.Item label="Cover width">
                          <InputNumber
                            min={1}
                            onChange={(width) =>
                              setDraft({
                                ...draft,
                                hero: { ...draft.hero, width: width ?? 0 },
                              })
                            }
                            value={draft.hero.width || null}
                          />
                        </Form.Item>
                        <Form.Item label="Cover height">
                          <InputNumber
                            min={1}
                            onChange={(height) =>
                              setDraft({
                                ...draft,
                                hero: { ...draft.hero, height: height ?? 0 },
                              })
                            }
                            value={draft.hero.height || null}
                          />
                        </Form.Item>
                      </Space>
                      <Form.Item label="Social image URL">
                        <Input
                          onChange={(event) =>
                            setDraft({ ...draft, ogImage: event.target.value })
                          }
                          value={draft.ogImage}
                        />
                      </Form.Item>
                    </>
                  ),
                  key: "settings",
                  label: "Settings",
                },
                ...locales.map((locale) => ({
                  children: (
                    <GuideCopyFields
                      alt={draft.hero.alt[locale]}
                      copy={draft.copy[locale]}
                      onAlt={(alt) =>
                        setDraft({
                          ...draft,
                          hero: {
                            ...draft.hero,
                            alt: { ...draft.hero.alt, [locale]: alt },
                          },
                        })
                      }
                      onCopy={(next) => updateCopy(locale, next)}
                      onSearch={(field, value) =>
                        setDraft({
                          ...draft,
                          search: {
                            ...draft.search,
                            [field]: {
                              ...draft.search[field],
                              [locale]: value,
                            },
                          },
                        })
                      }
                      search={{
                        subtitle: draft.search.subtitle[locale],
                        title: draft.search.title[locale],
                      }}
                    />
                  ),
                  key: locale,
                  label: localeLabels[locale],
                })),
              ]}
            />
          )}
          <Space wrap>
            <Button htmlType="submit" loading={pending} type="primary">
              {needsReview ? "Submit for review" : "Save guide"}
            </Button>
            <Button
              onClick={() =>
                setAdvanced(
                  advanced === null ? JSON.stringify(draft, null, 2) : null,
                )
              }
            >
              {advanced === null ? "Edit full document" : "Discard JSON edits"}
            </Button>
          </Space>
        </Card>
      </Form>
    </Space>
  );
}

function makeCopy(): GuideCopy {
  return {
    description: "",
    faq: [],
    metaTitle: "",
    sections: [{ heading: "", paragraphs: [""] }],
    summary: "",
    title: "",
  };
}
