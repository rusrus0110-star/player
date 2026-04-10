import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  playPause,
  setTime,
  changeVolume,
  toggleMute,
  nextRepeatMode,
  setPlaybackRate,
  seekForward,
  seekBackward,
} from "./redux/slices/audioPlayerSlice";
import {
  Card,
  Button,
  Slider,
  Space,
  Typography,
  Tag,
  Collapse,
  Row,
  Col,
  Segmented,
} from "antd";
import {
  PlayCircleOutlined,
  PauseCircleOutlined,
  StepBackwardOutlined,
  StepForwardOutlined,
  SoundOutlined,
  SoundFilled,
  RetweetOutlined,
  OneToOneOutlined,
  UndoOutlined,
} from "@ant-design/icons";
import "./App.css";

const { Title, Text } = Typography;
const { Panel } = Collapse;

function App() {
  const audioState = useSelector((state) => state.audioPlayer);
  const dispatch = useDispatch();

  // Format time to MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Volume icon based on level
  const getVolumeIcon = () => {
    if (audioState.isMuted || audioState.volume === 0) {
      return <SoundOutlined style={{ fontSize: "20px", color: "#999" }} />;
    }
    return <SoundFilled style={{ fontSize: "20px", color: "#1890ff" }} />;
  };

  // Repeat mode icon
  const getRepeatIcon = () => {
    switch (audioState.repeatMode) {
      case "one":
        return <OneToOneOutlined />;
      case "all":
        return <RetweetOutlined />;
      default:
        return <UndoOutlined />;
    }
  };

  // Repeat mode label
  const getRepeatLabel = () => {
    switch (audioState.repeatMode) {
      case "one":
        return "Repeat: One";
      case "all":
        return "Repeat: All";
      default:
        return "Repeat: Off";
    }
  };

  return (
    <div className="app-container">
      <Card className="player-card" bordered={false}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <Title level={2} style={{ margin: 0 }}>
            🎵 Audio Player
          </Title>
          <Text type="secondary">Sample Track.mp3</Text>
        </div>

        {/* Progress Timeline */}
        <div style={{ marginBottom: 30 }}>
          <Row justify="space-between" style={{ marginBottom: 8 }}>
            <Col>
              <Text strong>{formatTime(audioState.currentTime)}</Text>
            </Col>
            <Col>
              <Text type="secondary">{formatTime(audioState.maxTime)}</Text>
            </Col>
          </Row>
          <Slider
            min={0}
            max={audioState.maxTime}
            value={audioState.currentTime}
            onChange={(value) => dispatch(setTime(value))}
            tooltip={{ formatter: (value) => formatTime(value) }}
          />
        </div>

        {/* Main Playback Controls */}
        <Row justify="center" style={{ marginBottom: 30 }}>
          <Space size="large">
            <Button
              type="default"
              shape="circle"
              size="large"
              icon={<StepBackwardOutlined />}
              onClick={() => dispatch(seekBackward(10))}
            />
            <Button
              type="primary"
              shape="circle"
              size="large"
              icon={
                audioState.isPlaying ? (
                  <PauseCircleOutlined />
                ) : (
                  <PlayCircleOutlined />
                )
              }
              onClick={() => dispatch(playPause())}
              style={{ width: 64, height: 64, fontSize: 32 }}
            />
            <Button
              type="default"
              shape="circle"
              size="large"
              icon={<StepForwardOutlined />}
              onClick={() => dispatch(seekForward(10))}
            />
          </Space>
        </Row>

        {/* Volume Control */}
        <Card size="small" style={{ marginBottom: 20, background: "#fafafa" }}>
          <Row align="middle" gutter={16}>
            <Col>
              <Button
                type="text"
                icon={getVolumeIcon()}
                onClick={() => dispatch(toggleMute())}
              />
            </Col>
            <Col flex="auto">
              <Slider
                min={0}
                max={100}
                value={audioState.volume}
                onChange={(value) => dispatch(changeVolume(value))}
                tooltip={{ formatter: (value) => `${value}%` }}
              />
            </Col>
            <Col>
              <Text
                strong
                style={{
                  minWidth: 45,
                  display: "inline-block",
                  textAlign: "right",
                }}
              >
                {audioState.volume}%
              </Text>
            </Col>
          </Row>
        </Card>

        {/* Playback Speed */}
        <div style={{ marginBottom: 20 }}>
          <Text strong style={{ display: "block", marginBottom: 12 }}>
            Playback Speed:
          </Text>
          <Segmented
            options={[
              { label: "0.5x", value: 0.5 },
              { label: "0.75x", value: 0.75 },
              { label: "1.0x", value: 1.0 },
              { label: "1.25x", value: 1.25 },
              { label: "1.5x", value: 1.5 },
            ]}
            value={audioState.playbackRate}
            onChange={(value) => dispatch(setPlaybackRate(value))}
            block
          />
        </div>

        {/* Repeat Mode */}
        <div style={{ marginBottom: 20 }}>
          <Button
            type="dashed"
            icon={getRepeatIcon()}
            onClick={() => dispatch(nextRepeatMode())}
            block
          >
            {getRepeatLabel()}
          </Button>
        </div>

        {/* Status Tags */}
        <Row gutter={8} justify="center" style={{ marginBottom: 20 }}>
          <Col>
            <Tag color={audioState.isPlaying ? "success" : "default"}>
              {audioState.isPlaying ? "▶ Playing" : "⏸ Paused"}
            </Tag>
          </Col>
          {audioState.isMuted && (
            <Col>
              <Tag color="warning">🔇 Muted</Tag>
            </Col>
          )}
        </Row>

        {/* Debug Information */}
        <Collapse ghost>
          <Panel header="Redux State (Debug)" key="1">
            <pre
              style={{
                background: "#f5f5f5",
                padding: 16,
                borderRadius: 4,
                overflow: "auto",
                fontSize: 12,
              }}
            >
              {JSON.stringify(audioState, null, 2)}
            </pre>
          </Panel>
        </Collapse>
      </Card>
    </div>
  );
}

export default App;
