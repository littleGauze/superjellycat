#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

// 需要复制的资源映射
const assetMappings = [
  // 游戏相关图片
  {
    src: 'src/assets/images/games/littleswordmaster/banner-1920x1080.png',
    dest: 'public/images/games/littleswordmaster/banner-1920x1080.png'
  },
  {
    src: 'src/assets/images/games/littleswordmaster/logo-512.png',
    dest: 'public/images/games/littleswordmaster/logo-512.png'
  },
  // 游戏截图
  {
    src: 'src/assets/images/games/littleswordmaster/screenshots',
    dest: 'public/images/games/littleswordmaster/screenshots'
  },
  // 地球保卫计划图片
  {
    src: 'src/assets/images/games/earthDefenseInitiative',
    dest: 'public/images/games/earthDefenseInitiative'
  },
  // 弑神匕首图片
  {
    src: 'src/assets/images/games/goldslayerDagger',
    dest: 'public/images/games/goldslayerDagger'
  },
  // 末日喋血双雄图片
  {
    src: 'src/assets/images/games/bloodfallDuo',
    dest: 'public/images/games/bloodfallDuo'
  },
  // 一锤子买卖图片
  {
    src: 'src/assets/images/games/golden-egg-smash',
    dest: 'public/images/games/golden-egg-smash'
  },
  // 完美清洁公司图片
  {
    src: 'src/assets/images/games/perfect-cleaning-company',
    dest: 'public/images/games/perfect-cleaning-company'
  },
  // 吃我一记脑瓜崩图片
  {
    src: 'src/assets/images/games/head-flick',
    dest: 'public/images/games/head-flick'
  },
  // 我家地毯会爆金币图片
  {
    src: 'src/assets/images/games/flip-coin',
    dest: 'public/images/games/flip-coin'
  },
  // 重生随机细胞图片
  {
    src: 'src/assets/images/games/rebirth-cell',
    dest: 'public/images/games/rebirth-cell'
  },
  // 人类最后一颗脑瓜图片
  {
    src: 'src/assets/images/games/last-brain',
    dest: 'public/images/games/last-brain'
  },
  // 复制人大乱斗图片
  {
    src: 'src/assets/images/games/clone-brawl',
    dest: 'public/images/games/clone-brawl'
  },
  // 全民接水挑战图片
  {
    src: 'src/assets/images/games/water-catch',
    dest: 'public/images/games/water-catch'
  },
  // 逃出升天图片
  {
    src: 'src/assets/images/games/escape-ascent',
    dest: 'public/images/games/escape-ascent'
  },
  // 三刀切糕铺图片
  {
    src: 'src/assets/images/games/cake-shop',
    dest: 'public/images/games/cake-shop'
  },
  // 别惹这只小猪图片
  {
    src: 'src/assets/images/games/piggy-brawl',
    dest: 'public/images/games/piggy-brawl'
  },

  // 异界钓鱼佬图片
  {
    src: 'src/assets/images/games/theisekaiangler',
    dest: 'public/images/games/theisekaiangler'
  },

  // 工作室Logo
  {
    src: 'src/assets/images/superjellycat.png',
    dest: 'public/images/superjellycat.png'
  },
  // 开发者头像
  {
    src: 'src/assets/images/Avatar.jpg',
    dest: 'public/images/Avatar.jpg'
  }
]

// 创建目录
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
  }
}

// 复制文件
function copyFile(src, dest) {
  try {
    ensureDir(path.dirname(dest))
    fs.copyFileSync(src, dest)
    console.log(`✅ 复制: ${src} → ${dest}`)
  } catch (error) {
    console.error(`❌ 复制失败: ${src} → ${dest}`, error.message)
  }
}

// 复制目录
function copyDir(src, dest) {
  try {
    ensureDir(dest)
    const items = fs.readdirSync(src)
    
    for (const item of items) {
      const srcPath = path.join(src, item)
      const destPath = path.join(dest, item)
      const stat = fs.statSync(srcPath)
      
      if (stat.isDirectory()) {
        copyDir(srcPath, destPath)
      } else {
        copyFile(srcPath, destPath)
      }
    }
    console.log(`✅ 复制目录: ${src} → ${dest}`)
  } catch (error) {
    console.error(`❌ 复制目录失败: ${src} → ${dest}`, error.message)
  }
}

// 主函数
function main() {
  console.log('🚀 开始复制资源文件...')
  
  for (const mapping of assetMappings) {
    const srcPath = path.resolve(projectRoot, mapping.src)
    const destPath = path.resolve(projectRoot, mapping.dest)
    
    if (!fs.existsSync(srcPath)) {
      console.warn(`⚠️  源文件不存在: ${mapping.src}`)
      continue
    }
    
    const stat = fs.statSync(srcPath)
    if (stat.isDirectory()) {
      copyDir(srcPath, destPath)
    } else {
      copyFile(srcPath, destPath)
    }
  }
  
  console.log('✨ 资源文件复制完成!')
}

// 运行脚本
main()
