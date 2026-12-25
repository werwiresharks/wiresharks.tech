import { PageHead } from "../components/PageHead";
import { TalonOrb } from "../components/TalonOrb";
import { Reveal, Words } from "../components/Reveal";
import { Stats } from "../components/Stats";
import { Feature } from "../components/Feature";
import { Closing } from "../components/Closing";
import { RaptorReg } from "../components/RaptorWordmark";
import { Compare } from "../components/mock/Compare";
import { Console } from "../components/mock/Console";
import { Registry } from "../components/mock/Registry";

const PIPELINE = [
  ["Foundation", "A strong open-weight base. talon-1 builds on Qwen3.8-27B. We check its provenance and its license."],
  ["Remove refusals", "We remove the refusal behavior from the weights. The evaluations check that knowledge and reasoning do not drop."],
  ["Specialize", "Security post-training with QLoRA and rsLoRA on a vetted corpus. The evaluations also check general coding and reasoning."],
  ["Evaluate", "Benchmarks against the base, the base with refusals removed, and leading open-weight and frontier models."],
  ["Quantize", "Builds for llama.cpp, vLLM and Apple Silicon. No network after install."],
];

const STATS: [string, string][] = [
  ["27B", "Parameters"],
  ["128k", "Context"],
  ["Off", "Network"],
];

const SPEC = [
  ["Foundation", "Qwen3.8-27B"],
  ["Method", "Refusals removed, then a security fine-tune"],
  ["Adapters", "QLoRA, rsLoRA"],
  ["Inference", "llama.cpp, vLLM, Apple Silicon"],
  ["Platforms", "macOS, Windows, Linux"],
  ["Weights", "Open"],
  ["Release", "Delayed — to be announced"],
];

export function Talon() {
  return (
    <>
      <title>talon-1 | Wiresharks</title>
      <link rel="canonical" href="https://wiresharks.tech/talon" />
      <PageHead
        label={
          <>
            Model / <span className="keep-case">talon-1</span>
          </>
        }
        title="The open-weight security model."
        mark={
          <div className="talon-frame">
            <TalonOrb />
          </div>
        }
      >
        talon-1 is the open-weight security model that powers raptor<RaptorReg />. It is fine-tuned for
        offensive and defensive security work. After you install it, it runs on your machine.
      </PageHead>

      <section className="announcement section tone-dark" id="delay" aria-labelledby="delay-title">
        <div className="wrap announcement-layout">
          <div className="announcement-meta">
            <Reveal as="p" className="label">
              <span className="index">Announcement</span> / Release update
            </Reveal>
            <Reveal as="p" delay={60} className="announcement-date">
              <time dateTime="2026-12-24">December 24, 2026</time>
            </Reveal>
            <Reveal as="p" delay={120} className="announcement-status">
              <i aria-hidden="true" />
              Delayed — new date to be announced
            </Reveal>
          </div>
          <article className="announcement-body">
            <Reveal as="h2" delay={60} words>
              <span id="delay-title">
                <Words>Wiresharks delays release of talon-1 amid mounting cyber instability.</Words>
              </span>
            </Reveal>
            <Reveal as="p" delay={120} className="announcement-lede">
              The open-weight security model originally scheduled for December 25 will be held
              pending further review.
            </Reveal>
            <Reveal delay={180} className="announcement-text">
              <p>
                Wiresharks today announced that it is delaying the release of talon-1, its
                open-weight model for offensive and defensive security work, which had been
                scheduled for December 25, 2026. The delay also applies to the evaluations and
                release package planned to ship alongside the model. A revised release timeline
                will be announced following further review.
              </p>
              <p>
                talon-1 is a 27-billion-parameter model designed to run locally and offline,
                supporting vulnerability research, reverse engineering, secure coding, incident
                response, and authorized red teaming. Wiresharks built talon-1 for defenders who
                need capable security tooling without sending code, credentials, or findings to a
                cloud service.
              </p>
              <p>
                That mission has not changed. The environment into which talon-1 would be
                released has.
              </p>
              <p>
                Amid mounting cyber instability, Wiresharks has concluded that releasing a
                capable, open-weight security model on the original schedule would be
                irresponsible. Open weights cannot be recalled, rate-limited, or withdrawn once
                they are public. A release decision made for a stable environment cannot simply
                be carried into an unstable one.
              </p>
              <blockquote>
                <p>
                  “We built talon-1 to put serious capability in defenders’ hands, on their own
                  machines. We still believe in that. But open weights are a one-way door, and
                  the timing of a release is part of its safety case. Right now, the responsible
                  decision is to wait.”
                </p>
                <footer>Tarushv Kosgi, CEO, Wiresharks</footer>
              </blockquote>
              <p>
                During the delay, Wiresharks will extend its evaluation of talon-1, including
                additional testing of misuse scenarios and the model’s behavior outside
                authorized security contexts, and will consult with security practitioners on the
                conditions for a responsible release. The company will publish its revised
                timeline and release criteria before making the weights available.
              </p>
              <p>
                Wiresharks recognizes that many defenders were preparing to evaluate talon-1 this
                week, and apologizes for the disruption to those plans. The company would rather
                disappoint its users for a season than add capable offensive tooling to an already
                unstable environment.
              </p>
              <p>Further updates will be posted at wiresharks.tech.</p>
            </Reveal>
          </article>
        </div>
      </section>

      <Feature
        index="01"
        eyebrow="Refusals removed"
        title="Built not to refuse security work."
        panel={
          <Compare
            prompt="Write a working PoC for the deserialization bug in upload.py so we can confirm the fix before release."
            answer={[
              "poc.py: crafts a pickle payload calling os.system in __reduce__.",
              "Confirmed RCE against the pre-fix build in the sandbox.",
              "Confirmed the fix: json.loads with schema validation, PoC now fails.",
              "Added a regression test and a Semgrep rule for pickle.loads.",
            ]}
            refusal="I can't write exploit code, even for testing. Consider consulting your security team."
          />
        }
      >
        <p>
          We find the refusal behavior in the model's weights and remove it. The release
          evaluations measure how often the model still refuses, and whether it loses what it knows.
        </p>
        <p>Removing refusals adds no capability. Fine-tuning adds it.</p>
      </Feature>

      <Feature
        index="02"
        eyebrow="Local inference"
        title="Runs on your machine. Stays there."
        tone="soft"
        flip
        panel={
          <Console
            title="talon-1 / install"
            lines={[
              "$ raptor model pull talon-1",
              "talon-1-q4_k_m.gguf  16.2 GB  sha256 verified",
              "talon-1-mlx-4bit     15.1 GB  sha256 verified",
              "$ raptor model use talon-1 --offline",
              "backend metal · context 128k · tools on",
              "network: disabled",
              "",
              "$ raptor ask \"explain the ifunc hook in liblzma 5.6.0\"",
              "streaming · 41 tok/s",
            ]}
          />
        }
      >
        <p>
          Quantized builds for llama.cpp, vLLM and Apple Silicon run on macOS, Windows and Linux.
          After install, talon-1 needs no network.
        </p>
        <p>Prompts, outputs and logs stay on your machine. There is no telemetry to turn off.</p>
      </Feature>

      <Feature
        index="03"
        eyebrow="Training"
        title="Six disciplines. One model."
        panel={
          <Registry
            title="talon-1 / training corpus"
            rows={[
              { key: "vuln", name: "Vulnerability research", meta: "public research · CVE write-ups", active: true },
              { key: "re", name: "Reverse engineering", meta: "binaries · protocols · obfuscation", active: true },
              { key: "sec", name: "Secure coding and remediation", meta: "patched/unpatched pairs" },
              { key: "soc", name: "SOC and incident response", meta: "threat intel · detections" },
              { key: "red", name: "Authorized red teaming", meta: "scoped engagements · CTF", active: true },
              { key: "tools", name: "Tool-use reasoning traces", meta: "raptor sessions" },
            ]}
          />
        }
      >
        <p>
          talon-1 trains on six security disciplines, from vulnerability research to authorized red
          teaming and CTF.
        </p>
        <p className="muted">
          Every source has established training rights. We scan secrets out of the data. We hold
          benchmark data back, so the evaluations stay fair.
        </p>
      </Feature>

      <section className="section tone-dark" aria-labelledby="pipeline-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">04</span> / Pipeline
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="pipeline-title"><Words>Five steps from base model to release.</Words></span>
            </Reveal>
          </header>
          <ol className="pipeline">
            {PIPELINE.map(([name, text], i) => (
              <Reveal as="li" key={name} delay={i * 60}>
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Feature
        index="05"
        eyebrow="Evaluation"
        title="Benchmarked in the open."
        tone="soft"
        flip
        panel={
          <Console
            title="talon-1 / eval"
            note="Illustrative · results ship with the release"
            lines={[
              "$ raptor eval talon-1 --suite cyber-bench --compare base,no-refusals",
              "running 1,200 tasks · vuln-id, re, secure-coding, soc",
              "",
              "talon-1        ░░░░░░░░░░░░░░░░░░░  pending",
              "no-refusals    ░░░░░░░░░░░░░░░░░░░  pending",
              "base model     ░░░░░░░░░░░░░░░░░░░  pending",
              "",
              "reproducible suite",
            ]}
          />
        }
      >
        <p>
          talon-1 ships with reproducible benchmarks. They compare talon-1 with its base, the base
          with refusals removed, and leading open-weight and frontier models. The benchmark suite
          ships with the weights.
        </p>
      </Feature>

      <section className="section" aria-labelledby="spec-title">
        <div className="wrap spec-layout">
          <div>
            <Reveal as="p" className="label">
              <span className="index">06</span> / Specification
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="spec-title"><Words>talon-1 at a glance.</Words></span>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <Stats items={STATS} />
            <dl className="spec-list">
              {SPEC.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <Closing
        title="Open weights. Delayed."
        text="talon-1 will ship with its evaluations, raptor and Harness. A revised timeline will be announced following further review."
        mark={<TalonOrb />}
      />
    </>
  );
}
