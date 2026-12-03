import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '特定商取引法に基づく表記',
  alternates: { canonical: 'https://www.essence-coaching.net/tokushoho' },
};

interface Row {
  label: string;
  value: string;
}

const rows: Row[] = [
  {
    label: '販売事業者',
    value: '株式会社BaySherwood',
  },
  {
    label: '運営統括責任者',
    value: '引地 祥太',
  },
  {
    label: '所在地',
    value: '〒060-0042\n北海道札幌市中央区大通西3-6',
  },
  {
    label: '電話番号',
    value:
      '080-6097-7422\n受付時間：平日 10:00〜18:00（土日祝を除く）\n※お問い合わせは原則としてメールにてお願いいたします。',
  },
  {
    label: 'メールアドレス',
    value: 'info@baysherwood.net',
  },
  {
    label: 'ホームページURL',
    value: 'https://www.essence-coaching.net',
  },
  {
    label: '販売価格',
    value:
      '各プランのご利用料金（いずれも消費税込・月額）\n・ミニマムプラン：29,800円\n・スタンダードプラン：39,800円\n・フルコミットプラン：49,800円\n\nラストスパート完全伴走パック（直前期・限定募集）：128,000円（消費税込・一括払い）\n※新規のお客様のみ・定員15名・申込締切2026年12月20日\n※最新の価格は本ウェブサイト内の各プランページにて表示しております。',
  },
  {
    label: '商品代金以外に必要な費用',
    value:
      '・消費税：販売価格は消費税込の金額で表示しております。\n・インターネット接続料金および通信費：本サービスのご利用に必要な通信費（電話相談時の通話料金を含む）はお客様のご負担となります。',
  },
  {
    label: 'お支払方法',
    value:
      'クレジットカード決済（Visa / Mastercard / American Express / JCB）：ご注文時にお支払いが確定し、以降は毎月自動で継続課金されます。\n銀行振込：都度お振込みによるお支払いとなります（自動更新なし）。お申込み後、当社より振込先口座を個別にご案内いたします。',
  },
  {
    label: '代金の支払時期',
    value:
      'クレジットカード決済の場合：お申込み手続き完了時に当該月分の料金を課金し、以降は毎月の更新日に自動的に課金いたします（前払い）。\n銀行振込の場合：お申込み後、当社よりお送りするご案内に従い指定口座へお振込みください。',
  },
  {
    label: '役務の提供時期',
    value:
      'ご決済完了後、原則として3営業日以内に担当コーチよりご連絡を差し上げ、サービスを開始いたします。サービスの提供期間は、1回のご決済につきご決済日から起算して1か月間です。\n\n【電話相談について】\n電話相談は、ご契約プランに応じて1日または1週間あたりの実施回数に上限を設けており、1回あたりの時間は最大1時間を上限としております。\nコーチ側の事情やご相談内容・スケジュールの都合により、1回の相談時間内に十分な時間を確保できない場合や、その回で相談事項（アジェンダ）が消化しきれない場合には、後日近日中に追加の相談時間を優先的に調整し、当該期間内にお客様の疑問・ご不明点が解消されるよう柔軟に対応いたします。\nすなわち、上限回数・上限時間はあくまで目安であり、1時間に達していない場合や相談事項が残っている場合には、その週あたりの疑問が解消されるまで柔軟に調整のうえサポートいたします。',
  },
  {
    label: '自動継続課金について',
    value:
      'クレジットカード決済をご選択の場合、本サービスのご利用料金はご決済日の翌日から起算して30日後に自動的に更新・課金される仕組みとなっております。解約をご希望の場合は、次回更新日の前日までに当社所定の方法によりお手続きください。\n銀行振込をご選択の場合、自動更新は行われません。継続してご利用いただく場合は、都度お申し込みおよびお振込みが必要です。',
  },
  {
    label: '販売数量',
    value: '原則として制限はございません。ただし、当社の運営上の都合により各プランに定員を設ける場合がございます。',
  },
  {
    label: '申込の有効期限',
    value: '特にございません。',
  },
  {
    label: '申込みの撤回・契約の解除（中途解約）',
    value:
      '本サービスはデジタル役務（オンラインによる情報提供型サービス）を通信販売の形態で提供するものであり、特定商取引法上のクーリング・オフ制度の適用はございません。\nご決済完了後のお客様のご都合による中途解約およびご返金は、役務の性質上お受けできません。\nただし、当社の責めに帰すべき事由によりサービスを提供できなかった場合は、該当期間分の料金を全額ご返金いたします。\nクレジットカードの自動継続課金を停止される場合は、次回更新日の前日までにお手続きください。\n※ラストスパート完全伴走パックの解約・返金については、下記「ラストスパート完全伴走パックについて」の欄をご確認ください。',
  },
  {
    label: 'ラストスパート完全伴走パックについて',
    value:
      '【販売条件】\n価格：128,000円（消費税込・一括払い）。自動継続課金はございません。\n対象：新規のお客様のみ。定員15名。申込締切：2026年12月20日。\n\n【役務の内容】\n・毎日の進捗確認・チャット無制限\n・入試までの逆算ロードマップ（個別作成）\n・過去問・添削の優先キュー\n・電話相談（月2回・30分）\n・保護者を含む三者面談（開始時に1回）\n・Imashiru（過去問の合否判定ツール）使い放題 ※2027年3月31日まで\n・合格ライン差分レポート（隔週・保護者にも共有）\n・パック生限定ライブ（年末・共通テスト前週・共通テスト直後の3回）＋アーカイブ\n・共通テスト後の出願判定シート（自己採点の提出から72時間以内に文書でお渡し）\n・受験日程表の作成（出願締切・試験日・手続き期限を1枚に整理）\n・入試前日の個別メッセージと、前日・当日ガイド\n・結果後の進路相談（1回20分・2027年3月15日まで）\n\n【提供期間】\nお申込日から第一志望校の入試終了まで（最長2027年2月28日）。結果後の進路相談のみ2027年3月15日まで。\n\n【解約・返金】\n中途解約の場合、未経過月分の料金を返金いたします。月は暦月で数え、お申込月を開始月とします。月単価は128,000円を対象月数で割った額とします。\n三者面談・ロードマップ・Imashiru など提供済みの特典は、返金額の計算に影響しません（差し引きません）。結果後の進路相談は特典であり、返金計算の対象外です。\n返金時点をもって、Imashiru 等の特典のご利用は終了となります。\n\n【出願判定シートについて】\n共通テスト後の出願判定シートは、志望校リストを事前にご提出いただいた方が対象となります。',
  },
  {
    label: '不良品・役務提供不備への対応',
    value:
      '当社の責めに帰すべき事由により役務が提供されなかった場合、当社までご連絡ください。速やかに代替の提供日程を調整するか、または当該期間分の料金を返金いたします。',
  },
  {
    label: '動作環境',
    value:
      '本サービスのご利用には以下の環境が必要となります。\n・インターネット接続環境\n・パソコンまたはスマートフォン\n・最新版の主要ウェブブラウザ（Google Chrome / Safari / Microsoft Edge / Firefox）\n・電話相談ご利用時：マイク・カメラ付きデバイスおよびZoom等のビデオ通話アプリケーション',
  },
  {
    label: '特記事項',
    value:
      '・本サービスは学習支援および学習伴走を目的としたコーチングサービスであり、志望校への合格を保証するものではありません。\n・掲載されている合格率・合格実績は過去の実績に基づく数値であり、個別の成果を保証するものではありません。',
  },
];

export default function TokushohoPage() {
  return (
    <main style={{ paddingTop: '120px', paddingBottom: '80px', background: '#fff' }}>
      <div className="container" style={{ maxWidth: '820px' }}>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '14px',
            color: '#6B7280',
            marginBottom: '32px',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          トップに戻る
        </Link>

        <h1
          style={{
            fontFamily: "'Noto Serif JP', serif",
            fontSize: '28px',
            fontWeight: 600,
            marginBottom: '16px',
            color: '#2D2D3A',
          }}
        >
          特定商取引法に基づく表記
        </h1>
        <p
          style={{
            fontSize: '14px',
            color: '#6B7280',
            lineHeight: 1.9,
            marginBottom: '40px',
          }}
        >
          「特定商取引に関する法律」第11条に基づき、本サービスに関する情報を以下のとおり表示いたします。
        </p>

        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '14.5px',
          }}
        >
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} style={{ borderBottom: '1px solid #E5E7EB' }}>
                <th
                  className="tkh-th"
                  style={{
                    padding: '18px 16px 18px 0',
                    textAlign: 'left',
                    fontWeight: 600,
                    color: '#2D2D3A',
                    verticalAlign: 'top',
                    width: '260px',
                    lineHeight: 1.6,
                  }}
                >
                  {row.label}
                </th>
                <td
                  style={{
                    padding: '18px 0',
                    color: '#4B5563',
                    lineHeight: 2.0,
                    whiteSpace: 'pre-line',
                    verticalAlign: 'top',
                  }}
                >
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p
          style={{
            fontSize: '12px',
            color: '#9CA3AF',
            marginTop: '40px',
            lineHeight: 1.8,
          }}
        >
          制定日：2026年4月20日
        </p>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .tkh-th {
            display: block;
            width: 100% !important;
            padding-bottom: 4px !important;
            padding-top: 18px !important;
          }
          .tkh-th + td {
            display: block;
            padding-top: 0 !important;
            padding-bottom: 18px !important;
          }
        }
      `}</style>
    </main>
  );
}
