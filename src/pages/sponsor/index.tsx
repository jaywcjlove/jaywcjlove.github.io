import { FC, PropsWithChildren } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Wrapper } from '../../comps/Layout';
import { ReactComponent as PaypalIcon} from './paypal-color.svg';
import { ReactComponent as BuyMeACoffeeIcon} from './bmc-full-logo.svg';
import { ReactComponent as KoFiIcon} from './ko-fi.svg';

import afdian from './afdian.png'

const SponsorWrapper = styled(Wrapper)`
  padding: 5rem 0 8rem 0;
  max-width: 45rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  img + img {
    margin-left: 1rem;
  }
  ul {
    padding-left: 0.85em;
  }
  h2 {
    font: revert;
  }
  @media (max-width: 590px) {
    img + img {
      margin-left: 0;
    }
  }
`;

const SubTitle = styled.li`
  list-style: none;
  font-weight: bold;
  margin: 0;
  padding: 0;
  margin-left: -16px;
  padding: 5px 0;
  color: var(--color-fg-subtle);
`;

export const Component: FC<PropsWithChildren> = () => {
  const { t } = useTranslation();
  return (
    <SponsorWrapper>
      <h1>{t('sponsor.title')}</h1>
      <iframe src="https://github.com/sponsors/jaywcjlove/button" title="Sponsor jaywcjlove" height="32" width="114" frameBorder={0}></iframe>
      <p>{t('sponsor.info')}</p>
      <a href="https://www.paypal.com/paypalme/kennyiseeyou" target="_blank">
        <PaypalIcon height={54} />
      </a>
      <a target="_blank" href="https://ko-fi.com/N4N45BF3C">
        <KoFiIcon height={34} />
      </a>
      <a href="https://www.buymeacoffee.com/jaywcjlove" target="_blank">
        <BuyMeACoffeeIcon height={32} />
      </a>
      <p>
        <img src="/sponsor-alipay.jpg" width="250" />
        <img src="/sponsor-weixin.jpg" width="250" />
      </p>
      <a href="https://afdian.net/a/jaywcjlove" target="_blank">
        <img src={afdian} height={54} />
      </a>
      <p>{t('sponsor.info2')}</p>
      <h2># {t('sponsor.supporters')}</h2>
      <p>{t('sponsor.thankful')}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 16 }}>


        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://constly.com" target="_blank">
              <img src="/sponsor/constly-en.png" alt="Constly" style={{ width: "100%" }} />
            </a>
          </div>
          <div>
            <a href="https://constly.com" target="_blank"><b>Constly</b> - The WYSIWYG Markdown editor that only changes what you edit.</a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://constly.com" target="_blank" style={{ fontSize: 12 }}>Renders as you type. Free to use, no account needed, on macOS, Windows and Linux.</a>
          </div>
        </div>



        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://geetree.app" target="_blank">
              <img src="/sponsor/geetree.app.jpg" alt="geetree" style={{ width: "100%" }} />
            </a>
          </div>
          <div>
            <a href="https://geetree.app" target="_blank"><b>Geetree</b> - The professional Git client, rendered entirely on the GPU.</a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://geetree.app" target="_blank" style={{ fontSize: 12 }}>Built for huge repositories: millions of commits open in a second, instant search, JetBrains-grade diff and merge. Free.</a>
          </div>
        </div>


        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://amical.ai/?utm_source=awesome-mac" target="_blank">
              <img src="/sponsor/amical.ai.jpg" alt="amical" style={{ width: "100%" }} />
            </a>
          </div>
          <div>
            <a href="https://amical.ai/?utm_source=awesome-mac" target="_blank"><b>Amical</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://amical.ai/?utm_source=awesome-mac" target="_blank" style={{ fontSize: 12 }}>Type with your voice. Press a key and speak naturally. It comes out formatted for whatever app you're in. Local AI models, works offline, free and open source.</a>
          </div>
        </div>


        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://www.enconvo.com/" target="_blank">
              <img src="/sponsor/enconvo.com.png" alt="enconvo" style={{ width: "100%" }} />
            </a>
          </div>
          <div>
            <a href="https://www.enconvo.com/" target="_blank"><b>Enconvo</b> - 遍布整个 Mac 的 AI 智能体</a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://www.enconvo.com/" target="_blank" style={{ fontSize: 12 }}>它能看到您的屏幕，在您的应用中工作，并真正把事情做完。</a>
          </div>
        </div>


        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://getapps.cafe/" target="_blank">
              <img src="/sponsor/getapps.cafe.png" alt="getapps.cafe" style={{ width: "100%" }} />
            </a>
          </div>
          <div>
            <a href="https://getapps.cafe/" target="_blank"><b>getapps.cafe</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://getapps.cafe/" target="_blank" style={{ fontSize: 12 }}>60+ native Mac apps across utilities, office, creative, and productivity categories, all running locally so your data never leaves your machine.</a>
          </div>
        </div>


        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://apps.apple.com/app/apple-store/id6757860829?pt=80185800&ct=jay&mt=8" target="_blank">
              <img src="/sponsor/SubList.jpg" style={{ width: "100%" }} />
            </a>
          </div>
          <div>
            <a href="https://apps.apple.com/app/apple-store/id6757860829?pt=80185800&ct=jay&mt=8" target="_blank"><b>SubList</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://apps.apple.com/app/apple-store/id6757860829?pt=80185800&ct=jay&mt=8" target="_blank" style={{ fontSize: 12 }}>Bill Reminder & Renewal Alerts</a>
          </div>
        </div>


        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://doloffer.com" target="_blank">
              <img src="/sponsor/doloffer.jpg" style={{ width: "100%" }} />
            </a>
          </div>
          <div>
            <a href="https://doloffer.com" target="_blank"><b>DolOffer - 一站式数字订阅充值平台</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://doloffer.com" target="_blank" style={{ fontSize: 12 }}>主营 GPT、Claude 等 AI 多类数字服务会员正版订阅，9 折优惠码 AI8888，极速发货，售后无忧</a>
          </div>
        </div>

        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://hipixel.5km.tech/" target="_blank">
              <img src="/sponsor/HiPixel.jpeg" style={{ width: "100%" }} alt="HiPixel" />
            </a>
          </div>
          <div>
            <a href="https://hipixel.5km.tech/" target="_blank"><b>HiPixel</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://hipixel.5km.tech/" target="_blank" style={{ fontSize: 12 }}>An AI image super-resolution (upscaling and enhancement) tool designed specifically for macOS</a>
          </div>
        </div>

        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://ip.im/" target="_blank">
              <img src="/sponsor/ip.im.png" style={{ width: "100%" }} alt="IP.IM" />
            </a>
          </div>
          <div>
            <a href="https://ip.im/" target="_blank"><b>IP.IM</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://ip.im/" target="_blank" style={{ fontSize: 12 }}>Free IP address information query website</a>
          </div>
        </div>

        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://screensage.pro/" target="_blank">
              <img src="/sponsor/screensage.png" style={{ width: "100%" }} />
            </a>
          </div>
          <div>
            <a href="https://screensage.pro/" target="_blank"><b>ScreenSage Pro</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://screensage.pro/" target="_blank" style={{ fontSize: 12 }}>Record beautiful screen recordings in minutes on macOS</a>
          </div>
        </div>

        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://pawakalabs.com/products/fakey/" target="_blank">
              <img src="/sponsor/fakey.png" style={{ width: "100%" }} alt="Fakey - Manga Translator" />
            </a>
          </div>
          <div>
            <a href="https://pawakalabs.com/products/fakey/" target="_blank"><b>Fakey - Manga Translator</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://pawakalabs.com/products/fakey/" target="_blank" style={{ fontSize: 12 }}>Available for Android, iOS and browser extension</a>
          </div>
        </div>

        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://zenquery.app/?utm_source=github&utm_medium=referral&utm_campaign=awesome-mac" target="_blank">
              <img src="/sponsor/zenquery.png" style={{ width: "100%" }} alt="ZenQuery" />
            </a>
          </div>
          <div>
            <a href="https://zenquery.app/?utm_source=github&utm_medium=referral&utm_campaign=awesome-mac" target="_blank"><b>ZenQuery</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://zenquery.app/?utm_source=github&utm_medium=referral&utm_campaign=awesome-mac" target="_blank" style={{ fontSize: 12 }}>Instant Q/A on your data files (CSV, JSON, Excel, Parquet)</a>
          </div>
        </div>
        
        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://tuple.app/awesome-mac" target="_blank">
              <img src="/sponsor/tuple.app.png" style={{ width: "100%" }} alt="Tuple" />
            </a>
          </div>
          <div>
            <a href="https://tuple.app/awesome-mac" target="_blank"><b>Tuple</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://tuple.app/awesome-mac" target="_blank" style={{ fontSize: 12 }}>Tuple, the premier screen sharing app for developers on macOS and Windows.</a>
          </div>
        </div>

        <div style={{ lineHeight: '1.5rem' }}>
          <div>
            <a href="https://warp.dev/awesome-mac" target="_blank">
              <img src="/sponsor/warp-banner.png" style={{ width: "100%" }} alt="Warp" />
            </a>
          </div>
          <div>
            <a href="https://warp.dev/awesome-mac"><b>Warp, the intelligent terminal for developers!</b></a>
          </div>
          <div style={{ lineHeight: '1rem' }}>
            <a href="https://warp.dev/awesome-mac" target="_blank" style={{ fontSize: 12 }}>Available for MacOS, Linux, & Windows</a>
          </div>
        </div>

        <a href="https://www.swifdoo.com/" target="_blank">
          <img src="/sponsor/SwifDooPDF.png" height={45} alt="SwifDoo PDF" />
        </a>
      </div>

      <ul>
        <SubTitle>{t('sponsor.alipay')}</SubTitle>
        <li>**兰</li>
        <li>*祥</li>
        <li>**成</li>
        <li>**臣</li>
        <li>**伟</li>
        <li>**鹏</li>
        <li>*臣</li>
        <li>*宣</li>
        <li>*祥</li>
        <li>*源</li>
        <li>*超</li>
        <li>**遥</li>
        <li>**烨</li>
        <li>**博</li>
        <li>**宣</li>
        <li>**博</li>
        <li>*杰</li>
        <li>**辉</li>
        <li>**龙</li>
        <li>**豪</li>
        <li>**浩</li>
        <li>*岩</li>
        <li>*杰</li>
        <li>**怡</li>
        <li>*源</li>
        <li>*睿</li>
        <li>**南</li>
        <li>*港</li>
        <li>*杰</li>
        <li>**明</li>
        <SubTitle>{t('sponsor.paypal')}</SubTitle>
        <li>Pawaka Empire</li>
        <li>Caine Brian</li>
        <li>Bansal Nitin</li>
        <li>Schönmann Peter</li>
        <li>Marmitt Fabrizio</li>
        <li>Seaton Eric</li>
        <li><a href="https://x.com/samzong_" target="_blank">Mjano Chin</a></li>
        <li>Lengauer</li>
        <li>Killip Alan</li>
        <li>Wagenknecht Eiko</li>
        <li>Chao Yi</li>
        <SubTitle>{t('sponsor.wechatpay')}</SubTitle>
        <li>*心</li>
        <li>陈昌永</li>
        <li>苏awa</li>
        <li>Limichange(cm)</li>
        <li>youdu</li>
        <li>哈哈憨憨</li>
        <li>ZYJ</li>
        <li>方抢鎗</li>
        <li>北登</li>
        <li>Darwish</li>
        <li>小武Alan</li>
        <li>邹银标</li>
        <li>C.</li>
        <li>西瓜爸爸</li>
        <li>懒猫 - 谢谢，新年快乐</li>
        <li>Innei</li>
        <li>梦轩</li>
        <li>鱼先森是个...</li>
        <li>Kevin®</li>
        <SubTitle>{t('sponsor.buymeacoffee')}</SubTitle>
        <li>Caine Brian</li>
        <li>Tyler Eason</li>
        <li>@basketball_gm</li>
        <li>Observed Observer</li>
        <li>VolFervor</li>
      </ul>
    </SponsorWrapper>
  );
};
